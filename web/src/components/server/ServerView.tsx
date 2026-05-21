'use client';

import { Activity, Globe2, Languages, Gamepad2, ExternalLink, Clock } from '@vega-ui/icons';
import { Heading, Text, Badge, Code, Link as VegaLink } from '@vega-ui/react';
import { useSearchParams } from 'next/navigation';

import { Crumb } from '@/components/shell/Crumb';
import { PageContainer } from '@/components/shell/PageContainer';
import { StatStrip, StatCard } from '@/components/shell/StatStrip';
import { LoadingState, ErrorState, EmptyState } from '@/components/states/StateBlock';
import { formatPlayers, formatPlayersFull, formatRelative } from '@/i18n/format';
import { localePath, localeHref } from '@/i18n/paths';
import { usePlatformMeta } from '@/i18n/platforms';
import { useServer } from '@/lib/api/queries';
import { useI18n } from '@/providers/I18nProvider';

import { PlayersChartCard } from './PlayersChartCard';
import styles from './ServerView.module.css';

export function ServerView() {
  const params = useSearchParams();
  const platform = params.get('platform') ?? '';
  const host = params.get('host') ?? '';
  const { t } = useI18n();

  if (!platform || !host) {
    return (
      <PageContainer>
        <BackLink platform={platform} />
        <EmptyState
          title={t.server.noServerTitle}
          description={t.server.noServerDescription}
        />
      </PageContainer>
    );
  }

  return <ServerContent platform={platform} host={host} />;
}

function ServerContent({ platform, host }: { platform: string; host: string }) {
  const { data, isLoading, isError, refetch } = useServer({ platform, host });
  const { t, locale } = useI18n();
  const meta = usePlatformMeta(platform);

  if (isLoading) {
    return (
      <PageContainer>
        <BackLink platform={platform} />
        <LoadingState label={t.server.loading} />
      </PageContainer>
    );
  }

  if (isError) {
    return (
      <PageContainer>
        <BackLink platform={platform} />
        <ErrorState
          title={t.server.notFoundTitle}
          description={t.server.notFoundDescription}
          onRetry={() => refetch()}
        />
      </PageContainer>
    );
  }

  if (!data) {
    return (
      <PageContainer>
        <BackLink platform={platform} />
        <EmptyState title={t.server.noData} />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <BackLink platform={platform} />

      <div className={styles.serverDetail}>
        <div className={styles.header}>
          <Text size={2} className={styles.platformLabel}>
            {meta.label}
          </Text>
          <Heading as="h1" size={9} fontWeight={600} className={styles.title}>
            {data.name}
          </Heading>
          <div className={styles.meta}>
            <span className={styles.metaItem}>
              <Code size={1}>{host}</Code>
            </span>
            {data.gamemode && (
              <span className={styles.metaItem}>
                <Gamepad2 size={14} aria-hidden="true" />
                {data.gamemode}
              </span>
            )}
            {data.language && (
              <span className={styles.metaItem}>
                <Languages size={14} aria-hidden="true" />
                {data.language.toUpperCase()}
              </span>
            )}
            {data.url && (
              <span className={styles.metaItem}>
                <Globe2 size={14} aria-hidden="true" />
                <VegaLink href={data.url} target="_blank" rel="noreferrer noopener">
                  {t.server.metaWebsite}
                  <ExternalLink size={12} className={styles.metaLinkTrail} />
                </VegaLink>
              </span>
            )}
            {data.collectedAt && (
              <span className={styles.metaItem}>
                <Clock size={14} aria-hidden="true" />
                {t.server.metaUpdated(formatRelative(data.collectedAt, locale))}
              </span>
            )}
          </div>
        </div>

        <StatStrip>
          <StatCard
            icon={<Activity size={16} />}
            label={t.server.statOnline}
            value={formatPlayers(data.playersCount ?? 0, locale)}
            valueTitle={formatPlayersFull(data.playersCount ?? 0, locale)}
            hint={t.server.statOnlineHint}
          />
          {data.gamemode && (
            <StatCard
              label={t.server.statGamemode}
              value={data.gamemode}
              valueClassName={styles.gamemodeValue}
            />
          )}
          <StatCard
            label={t.server.statStatus}
            value={
              <Badge variant={data.playersCount ? 'success' : 'info'} appearance="surface" size="md">
                {data.playersCount ? t.server.statusActive : t.server.statusQuiet}
              </Badge>
            }
            valueClassName={styles.statusValue}
          />
        </StatStrip>

        <PlayersChartCard platform={platform} host={host} />
      </div>
    </PageContainer>
  );
}

function BackLink({ platform }: { platform: string }) {
  const { t, locale } = useI18n();
  const href = platform
    ? localeHref(locale, '/servers', { platform })
    : localePath(locale, '/');
  const label = platform ? t.crumbs.backToServers : t.crumbs.allPlatforms;
  return <Crumb href={href} label={label} />;
}
