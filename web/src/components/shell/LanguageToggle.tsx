'use client';

import { IconButton } from '@vega-ui/react';

import { LOCALES, LOCALE_LABEL, type Locale } from '@/i18n/types';
import { useI18n } from '@/providers/I18nProvider';

import styles from './LanguageToggle.module.css';

export function LanguageToggle() {
  const { locale, setLocale, t } = useI18n();

  const nextLocale: Locale =
    LOCALES[(LOCALES.indexOf(locale) + 1) % LOCALES.length];

  return (
    <IconButton
      variant="secondary"
      appearance="ghost"
      size="md"
      aria-label={t.language.aria(LOCALE_LABEL[locale], LOCALE_LABEL[nextLocale])}
      title={`${t.language.label}: ${LOCALE_LABEL[locale]}`}
      onClick={() => setLocale(nextLocale)}
    >
      <span className={styles.code}>{locale.toUpperCase()}</span>
    </IconButton>
  );
}
