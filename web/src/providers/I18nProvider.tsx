'use client';

import { useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';

import { en } from '@/i18n/translations/en';
import { ru } from '@/i18n/translations/ru';
import type { Locale, Messages } from '@/i18n/types';

// Both bundles are imported here so the provider works as a plain client
// component receiving only a serialisable `initialLocale` prop. Per-locale
// bundle splitting would require either function-free messages (no
// interpolation helpers) or threading a client provider down from the
// layout — both meaningfully more complex than the ~3KB gzip we'd save.
const BUNDLES: Record<Locale, Messages> = { en, ru };
const RU_PREFIX = /^\/ru(?=\/|$)/;

interface I18nContextValue {
  locale: Locale;
  t: Messages;
  setLocale: (next: Locale) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

interface I18nProviderProps {
  initialLocale: Locale;
  children: ReactNode;
}

// URL is the source of truth for locale — each /(en) and /ru route group
// ships its own statically-rendered HTML with the correct lang/title/meta.
// Switching language is a full navigation (`router.push`) so the bot-visible
// document changes too, which is what makes Russian SEO work.
export function I18nProvider({ initialLocale, children }: I18nProviderProps) {
  const router = useRouter();

  const setLocale = useCallback(
    (next: Locale) => {
      if (typeof window === 'undefined') return;
      if (next === initialLocale) return;

      const url = new URL(window.location.href);
      const stripped = url.pathname.replace(RU_PREFIX, '') || '/';
      const targetPath =
        next === 'ru' ? (stripped === '/' ? '/ru' : `/ru${stripped}`) : stripped;
      router.push(`${targetPath}${url.search}`);
    },
    [initialLocale, router],
  );

  const value = useMemo<I18nContextValue>(
    () => ({ locale: initialLocale, t: BUNDLES[initialLocale], setLocale }),
    [initialLocale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used inside <I18nProvider>');
  }
  return ctx;
}

export function useT(): Messages {
  return useI18n().t;
}

export function useLocale(): Locale {
  return useI18n().locale;
}
