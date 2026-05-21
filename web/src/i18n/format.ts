import type { Locale } from './types';

// Number locales — Russian uses non-breaking spaces as thousand separators,
// English uses commas. Browser handles both via Intl.NumberFormat.
const NUMBER_LOCALES: Record<Locale, string> = {
  en: 'en-US',
  ru: 'ru-RU',
};

const compactCache = new Map<Locale, Intl.NumberFormat>();
const fullCache = new Map<Locale, Intl.NumberFormat>();
const dateShortCache = new Map<Locale, Intl.DateTimeFormat>();
const relativeCache = new Map<Locale, Intl.RelativeTimeFormat>();

function compactFor(locale: Locale): Intl.NumberFormat {
  let f = compactCache.get(locale);
  if (!f) {
    f = new Intl.NumberFormat(NUMBER_LOCALES[locale], {
      notation: 'compact',
      maximumFractionDigits: 1,
    });
    compactCache.set(locale, f);
  }
  return f;
}

function fullFor(locale: Locale): Intl.NumberFormat {
  let f = fullCache.get(locale);
  if (!f) {
    f = new Intl.NumberFormat(NUMBER_LOCALES[locale]);
    fullCache.set(locale, f);
  }
  return f;
}

function dateShortFor(locale: Locale): Intl.DateTimeFormat {
  let f = dateShortCache.get(locale);
  if (!f) {
    f = new Intl.DateTimeFormat(NUMBER_LOCALES[locale], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    dateShortCache.set(locale, f);
  }
  return f;
}

function relativeFor(locale: Locale): Intl.RelativeTimeFormat {
  let f = relativeCache.get(locale);
  if (!f) {
    f = new Intl.RelativeTimeFormat(NUMBER_LOCALES[locale], { numeric: 'auto' });
    relativeCache.set(locale, f);
  }
  return f;
}

export function formatPlayers(value: number | null | undefined, locale: Locale): string {
  if (value == null) return '—';
  if (value >= 10_000) return compactFor(locale).format(value);
  return fullFor(locale).format(value);
}

export function formatPlayersFull(value: number | null | undefined, locale: Locale): string {
  if (value == null) return '—';
  return fullFor(locale).format(value);
}

export function formatNumber(value: number, locale: Locale): string {
  return fullFor(locale).format(value);
}

export function formatDateTimeShort(
  value: string | Date | undefined,
  locale: Locale,
): string {
  if (!value) return '—';
  const d = typeof value === 'string' ? new Date(value) : value;
  return dateShortFor(locale).format(d);
}

export function formatRelative(
  value: string | Date | undefined,
  locale: Locale,
): string {
  if (!value) return '—';
  const d = typeof value === 'string' ? new Date(value) : value;
  const diffMs = Date.now() - d.getTime();
  const diffSec = Math.round(diffMs / 1000);
  const abs = Math.abs(diffSec);
  const rtf = relativeFor(locale);
  if (abs < 60) return rtf.format(-diffSec, 'second');
  if (abs < 3600) return rtf.format(-Math.round(diffSec / 60), 'minute');
  if (abs < 86_400) return rtf.format(-Math.round(diffSec / 3600), 'hour');
  return rtf.format(-Math.round(diffSec / 86_400), 'day');
}

interface RangeTick {
  ts: number;
  locale: Locale;
}

export function formatXTick(
  { ts, locale }: RangeTick,
  precision: 'perHour' | 'perDay',
): string {
  const d = new Date(ts);
  if (precision === 'perDay') {
    return new Intl.DateTimeFormat(NUMBER_LOCALES[locale], {
      month: 'short',
      day: 'numeric',
    }).format(d);
  }
  return new Intl.DateTimeFormat(NUMBER_LOCALES[locale], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
  }).format(d);
}

export function formatTooltipTime(
  ts: number,
  precision: 'perHour' | 'perDay',
  locale: Locale,
): string {
  const d = new Date(ts);
  if (precision === 'perDay') {
    return new Intl.DateTimeFormat(NUMBER_LOCALES[locale], {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(d);
  }
  return dateShortFor(locale).format(d);
}
