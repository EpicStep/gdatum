'use client';

import { Server, ChevronRight } from '@vega-ui/icons';
import { Heading, Text } from '@vega-ui/react';
import Link from 'next/link';

import { formatPlayers, formatPlayersFull } from '@/i18n/format';
import { localeHref } from '@/i18n/paths';
import { usePlatformMeta } from '@/i18n/platforms';
import type { MultiplayerSummary } from '@/lib/api/client';
import { useI18n } from '@/providers/I18nProvider';


import styles from './PlatformCard.module.css';

interface PlatformCardProps {
  summary: MultiplayerSummary;
}

export function PlatformCard({ summary }: PlatformCardProps) {
  const meta = usePlatformMeta(summary.name);
  const { t, locale } = useI18n();
  const href = localeHref(locale, '/servers', { platform: summary.name });

  return (
    <Link
      href={href}
      className={styles.platformCard}
      aria-label={t.platforms.cardAria(meta.label, formatPlayersFull(summary.playersCount, locale))}
    >
      <div className={styles.head}>
        <span className={styles.icon} aria-hidden="true">
          <Server size={22} />
        </span>
        <div>
          <Heading as="h3" size={4} fontWeight={600} className={styles.title}>
            {meta.label}
          </Heading>
          <Text size={2} className={styles.hint}>
            {meta.tagline}
          </Text>
        </div>
      </div>
      <div className={styles.body}>
        <div>
          <div
            className={styles.count}
            title={formatPlayersFull(summary.playersCount, locale)}
          >
            {formatPlayers(summary.playersCount, locale)}
          </div>
          <Text size={1} className={styles.hint}>
            {t.platforms.cardHint}
          </Text>
        </div>
        <ChevronRight size={18} aria-hidden="true" className={styles.chevron} />
      </div>
    </Link>
  );
}
