'use client';

import {
  useCallback,
  useDeferredValue,
  useMemo,
  useState,
  type CSSProperties,
  type MouseEvent,
} from 'react';

import { StateBlock } from '@/components/states/StateBlock';
import { formatPlayersFull, formatTooltipTime, formatXTick } from '@/i18n/format';
import type { ServerStatisticPoint } from '@/lib/api/client';
import { useI18n } from '@/providers/I18nProvider';


import styles from './PlayersChart.module.css';

interface PlayersChartProps {
  data: ServerStatisticPoint[];
  precision: 'perHour' | 'perDay';
  height?: number;
}

const PAD_TOP = 16;
const PAD_BOTTOM = 28;
const PAD_LEFT = 44;
const PAD_RIGHT = 16;
const VIEWBOX_W = 800;

interface Point {
  t: number;
  y: number;
  sx: number;
  sy: number;
}

export function PlayersChart({ data, precision, height = 280 }: PlayersChartProps) {
  const [hover, setHover] = useState<Point | null>(null);
  // Defer the hover point so mousemove doesn't block on tooltip render —
  // React can drop intermediate frames on weak devices.
  const hoverDeferred = useDeferredValue(hover);
  const { t, locale } = useI18n();

  const sorted = useMemo(
    () =>
      data.filter(isCompletePoint).slice().sort(
        (a, b) => new Date(a.collectedAt).getTime() - new Date(b.collectedAt).getTime(),
      ),
    [data],
  );

  const geom = useMemo(() => {
    if (sorted.length < 2) return null;

    const xMin = new Date(sorted[0].collectedAt).getTime();
    const xMax = new Date(sorted[sorted.length - 1].collectedAt).getTime();
    const yMax = Math.max(1, ...sorted.map((p) => p.playersCount));
    const niceMax = niceCeil(yMax);

    const innerW = VIEWBOX_W - PAD_LEFT - PAD_RIGHT;
    const innerH = height - PAD_TOP - PAD_BOTTOM;

    const xScale = (ts: number) =>
      PAD_LEFT + ((ts - xMin) / Math.max(1, xMax - xMin)) * innerW;
    const yScale = (y: number) => PAD_TOP + innerH - (y / niceMax) * innerH;

    const points: Point[] = sorted.map((p) => {
      const ts = new Date(p.collectedAt).getTime();
      return { t: ts, y: p.playersCount, sx: xScale(ts), sy: yScale(p.playersCount) };
    });

    const linePath = points
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.sx.toFixed(2)},${p.sy.toFixed(2)}`)
      .join(' ');

    const areaPath = `${linePath} L${points[points.length - 1].sx.toFixed(2)},${(
      PAD_TOP + innerH
    ).toFixed(2)} L${points[0].sx.toFixed(2)},${(PAD_TOP + innerH).toFixed(2)} Z`;

    const yTicks = buildYTicks(niceMax);
    const xTicks = buildXTicks(xMin, xMax);

    return { points, yMax: niceMax, xScale, yScale, linePath, areaPath, yTicks, xTicks };
  }, [sorted, height]);

  const handleMove = useCallback(
    (e: MouseEvent<SVGSVGElement>) => {
      if (!geom) return;
      const svg = e.currentTarget;
      const rect = svg.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * VIEWBOX_W;
      const closest = geom.points.reduce(
        (best, p) => (Math.abs(p.sx - x) < Math.abs(best.sx - x) ? p : best),
        geom.points[0],
      );
      setHover(closest);
    },
    [geom],
  );

  if (!geom) {
    return (
      <div className={styles.body} style={{ height }}>
        <StateBlock title={t.chart.emptyTitle} description={t.chart.emptyDescription} />
      </div>
    );
  }

  return (
    <div className={styles.body} style={{ height }}>
      <svg
        className={styles.svg}
        viewBox={`0 0 ${VIEWBOX_W} ${height}`}
        width="100%"
        height={height}
        preserveAspectRatio="none"
        onMouseMove={handleMove}
        onMouseLeave={() => setHover(null)}
        role="img"
        aria-label={t.chart.aria}
      >
        <defs>
          <linearGradient id="players-area-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--fills-primary)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--fills-primary)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {geom.yTicks.map((tick) => {
          const y = geom.yScale(tick);
          return (
            <g key={`yt-${tick}`}>
              <line
                x1={PAD_LEFT}
                x2={VIEWBOX_W - PAD_RIGHT}
                y1={y}
                y2={y}
                className={styles.gridLine}
              />
              <text x={PAD_LEFT - 8} y={y + 4} textAnchor="end" className={styles.gridLabel}>
                {formatPlayersFull(tick, locale)}
              </text>
            </g>
          );
        })}

        {geom.xTicks.map((tick) => {
          const x = geom.xScale(tick);
          return (
            <text
              key={`xt-${tick}`}
              x={x}
              y={height - 8}
              textAnchor="middle"
              className={styles.gridLabel}
            >
              {formatXTick({ ts: tick, locale }, precision)}
            </text>
          );
        })}

        <path d={geom.areaPath} fill="url(#players-area-fill)" />
        <path d={geom.linePath} className={styles.line} vectorEffect="non-scaling-stroke" />

        {hoverDeferred && (
          <g>
            <line
              x1={hoverDeferred.sx}
              x2={hoverDeferred.sx}
              y1={PAD_TOP}
              y2={height - PAD_BOTTOM}
              className={styles.hoverLine}
            />
            <circle
              cx={hoverDeferred.sx}
              cy={hoverDeferred.sy}
              r={5}
              className={styles.hoverDot}
            />
          </g>
        )}
      </svg>

      {hoverDeferred && (
        <Tooltip
          x={hoverDeferred.sx / VIEWBOX_W}
          point={hoverDeferred}
          precision={precision}
        />
      )}
    </div>
  );
}

function Tooltip({
  x,
  point,
  precision,
}: {
  x: number;
  point: Point;
  precision: 'perHour' | 'perDay';
}) {
  const { t, locale } = useI18n();
  const time = formatTooltipTime(point.t, precision, locale);

  const horizontalAnchor: CSSProperties =
    x > 0.7
      ? { right: `${(1 - x) * 100}%`, transform: 'translateX(50%)' }
      : { left: `${x * 100}%`, transform: 'translateX(-50%)' };

  return (
    <div role="tooltip" aria-live="polite" className={styles.tooltip} style={horizontalAnchor}>
      <div className={styles.tooltipTime}>{time}</div>
      <div className={styles.tooltipValue}>
        {t.chart.tooltipPlayers(formatPlayersFull(point.y, locale))}
      </div>
    </div>
  );
}

// Narrows the optional fields on ServerStatisticPoint that openapi marks
// required but we still defensively check. After this guard both fields
// are known-present.
type CompletePoint = ServerStatisticPoint & { collectedAt: string; playersCount: number };
function isCompletePoint(d: ServerStatisticPoint): d is CompletePoint {
  return Boolean(d.collectedAt) && typeof d.playersCount === 'number';
}

function niceCeil(n: number): number {
  if (n <= 5) return 5;
  const pow = Math.pow(10, Math.floor(Math.log10(n)));
  const norm = n / pow;
  let nice: number;
  if (norm <= 1) nice = 1;
  else if (norm <= 2) nice = 2;
  else if (norm <= 5) nice = 5;
  else nice = 10;
  return nice * pow;
}

function buildYTicks(yMax: number): number[] {
  const count = 4;
  return Array.from({ length: count + 1 }, (_, i) => Math.round((yMax / count) * i));
}

function buildXTicks(xMin: number, xMax: number): number[] {
  const count = 5;
  return Array.from({ length: count }, (_, i) => xMin + ((xMax - xMin) / (count - 1)) * i);
}
