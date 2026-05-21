import type { Locale } from './types';

export function localePath(locale: Locale, path: string): string {
  const cleaned = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'ru') {
    return cleaned === '/' ? '/ru' : `/ru${cleaned}`;
  }
  return cleaned;
}

export function localeHref(
  locale: Locale,
  path: string,
  query?: Record<string, string | number | undefined>,
): string {
  const base = localePath(locale, path);
  if (!query) return base;
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v != null && v !== '') params.set(k, String(v));
  }
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}
