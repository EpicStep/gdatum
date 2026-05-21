'use client';

import { Activity, Globe2 } from '@vega-ui/icons';
import { useMemo } from 'react';

import { PageContainer } from '@/components/shell/PageContainer';
import { PageHeading } from '@/components/shell/PageHeading';
import { SectionHeading } from '@/components/shell/SectionHeading';
import { StatStrip, StatCard } from '@/components/shell/StatStrip';
import { ErrorState, LoadingState, EmptyState } from '@/components/states/StateBlock';
import { formatPlayers, formatPlayersFull } from '@/i18n/format';
import { useMultiplayerSummaries } from '@/lib/api/queries';
import { useI18n } from '@/providers/I18nProvider';

import { PlatformCard } from './PlatformCard';
import styles from './PlatformsView.module.css';

export function PlatformsView() {
  const { data, isLoading, isError, refetch } = useMultiplayerSummaries();
  const { t, locale } = useI18n();

  const totals = useMemo(() => {
    if (!data?.length) return { players: 0, platforms: 0 };
    return {
      players: data.reduce((acc, p) => acc + (p.playersCount ?? 0), 0),
      platforms: data.length,
    };
  }, [data]);

  return (
    <PageContainer>
      <PageHeading title={t.platforms.pageTitle} description={t.platforms.pageDescription} />

      <StatStrip>
        <StatCard
          icon={<Activity size={16} />}
          label={t.platforms.statTotalOnline}
          value={formatPlayers(totals.players, locale)}
          valueTitle={formatPlayersFull(totals.players, locale)}
        />
        <StatCard
          icon={<Globe2 size={16} />}
          label={t.platforms.statPlatforms}
          value={String(totals.platforms)}
        />
      </StatStrip>

      <section className={styles.section}>
        <SectionHeading title={t.platforms.sectionTitle} />
        {isLoading ? (
          <LoadingState label={t.platforms.loading} />
        ) : isError ? (
          <ErrorState
            title={t.platforms.loadFailedTitle}
            description={t.platforms.loadFailedDescription}
            onRetry={() => refetch()}
          />
        ) : !data?.length ? (
          <EmptyState title={t.platforms.empty} />
        ) : (
          <div className={styles.platformsGrid}>
            {data.map((p) => (
              <PlatformCard key={p.name} summary={p} />
            ))}
          </div>
        )}
      </section>
    </PageContainer>
  );
}
