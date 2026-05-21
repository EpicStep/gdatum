export type Locale = 'en' | 'ru';

export const LOCALES = ['en', 'ru'] as const satisfies readonly Locale[];

export const LOCALE_LABEL: Record<Locale, string> = {
  en: 'English',
  ru: 'Русский',
};

// The shape of every locale bundle. Built from `en` so the English file is
// the source of truth — `ru` is type-checked against it.
import type { en } from './translations/en';

export type Messages = typeof en;
