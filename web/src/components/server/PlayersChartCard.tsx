'use client';

import {
  Heading,
  Text,
  SegmentedControl,
  SegmentedControlItem,
  SegmentedControlIndicator,
  SegmentedControlItemHiddenInput,
} from '@vega-ui/react';
import { useMemo, useState, useTransition } from 'react';

import { LoadingState, ErrorState } from '@/components/states/StateBlock';
import { useServerStatistics } from '@/lib/api/queries';
import { useT } from '@/providers/I18nProvider';

import { PlayersChart } from './PlayersChart';
import styles from './PlayersChartCard.module.css';

type RangeKey = '24h' | '7d' | '30d' | '90d';

const RANGES = {
  '24h': { hours: 24, precision: 'perHour' as const },
  '7d': { hours: 24 * 7, precision: 'perHour' as const },
  '30d': { hours: 24 * 30, precision: 'perDay' as const },
  '90d': { hours: 24 * 90, precision: 'perDay' as const },
} as const satisfies Record<RangeKey, { hours: number; precision: 'perHour' | 'perDay' }>;

const RANGE_KEYS = Object.keys(RANGES) as RangeKey[];

const isRangeKey = (v: string): v is RangeKey => v in RANGES;

interface PlayersChartCardProps {
  platform: string;
  host: string;
}

export function PlayersChartCard({ platform, host }: PlayersChartCardProps) {
  const [rangeKey, setRangeKey] = useState<RangeKey>('7d');
  const [, startTransition] = useTransition();
  const t = useT();
  const { precision, hours } = RANGES[rangeKey];

  const { from, to } = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getTime() - hours * 3_600_000);
    return { from: start.toISOString(), to: now.toISOString() };
  }, [hours]);

  const query = useServerStatistics({
    platform,
    host,
    from,
    to,
    precision,
  });

  return (
    <div className={styles.chartCard}>
      <div className={styles.head}>
        <div className={styles.title}>
          <Heading as="h2" size={4} fontWeight={600}>
            {t.chart.title}
          </Heading>
          <Text size={2} className={styles.titleMeta}>
            {t.chart.rangeSubtitle(precision, t.chart.ranges[rangeKey])}
          </Text>
        </div>

        <div className={styles.controls}>
          <span className={styles.legend} aria-hidden="true">
            <span className={styles.dot} />
            {t.chart.legend}
          </span>
          <SegmentedControl
            name="chart-range"
            size="sm"
            variant="primary"
            value={rangeKey}
            onChange={(e) => {
              const v = e.target.value;
              if (isRangeKey(v)) {
                startTransition(() => setRangeKey(v));
              }
            }}
          >
            <SegmentedControlIndicator />
            {RANGE_KEYS.map((r) => (
              <SegmentedControlItem key={r} value={r}>
                <SegmentedControlItemHiddenInput />
                {t.chart.ranges[r]}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>
      </div>

      {query.isLoading ? (
        <LoadingState label={t.chart.loading} />
      ) : query.isError ? (
        <ErrorState
          title={t.chart.loadFailedTitle}
          description={t.chart.loadFailedDescription}
          onRetry={() => query.refetch()}
        />
      ) : (
        <PlayersChart data={query.data ?? []} precision={precision} />
      )}
    </div>
  );
}
