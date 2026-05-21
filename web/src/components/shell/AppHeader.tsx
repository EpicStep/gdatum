'use client';

import { Text } from '@vega-ui/react';
import Link from 'next/link';

import { localePath } from '@/i18n/paths';
import { useI18n } from '@/providers/I18nProvider';

import styles from './AppHeader.module.css';
import { LanguageToggle } from './LanguageToggle';
import { Logo } from './Logo';
import { RefreshButton } from './RefreshButton';
import { ThemeToggle } from './ThemeToggle';

export function AppHeader() {
  const { t, locale } = useI18n();
  return (
    <header className={styles.appHeader}>
      <div className={styles.inner}>
        <Link href={localePath(locale, '/')} className={styles.brand} aria-label={t.brand.homeAria}>
          <Logo size={28} className={styles.mark} title={t.brand.name} />
          <Text size={3} fontWeight={600}>{t.brand.name}</Text>
        </Link>
        <div className={styles.actions}>
          <RefreshButton />
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
