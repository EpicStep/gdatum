'use client';

import { Users } from '@vega-ui/icons';
import { Code, Heading } from '@vega-ui/react';
import Link from 'next/link';

import { formatPlayers, formatPlayersFull } from '@/i18n/format';
import { localeHref } from '@/i18n/paths';
import type { ServerSummary } from '@/lib/api/client';
import { useI18n } from '@/providers/I18nProvider';


import styles from './ServerRow.module.css';

interface ServerRowProps {
  platform: string;
  server: ServerSummary;
}

export function ServerRow({ platform, server }: ServerRowProps) {
  const { t, locale } = useI18n();
  const href = localeHref(locale, '/server', { platform, host: server.host });

  return (
    <Link href={href} className={styles.serverRow}>
      <div className={styles.head}>
        <div>
          <Heading
            as="h3"
            size={3}
            fontWeight={600}
            className={styles.name}
            title={server.name}
          >
            {server.name}
          </Heading>
          <Code size={1} className={styles.host}>{server.host}</Code>
        </div>
        <span
          className={styles.players}
          aria-label={t.servers.rowAria(formatPlayersFull(server.playersCount, locale))}
        >
          <Users size={14} aria-hidden="true" />
          {formatPlayers(server.playersCount, locale)}
        </span>
      </div>
    </Link>
  );
}
