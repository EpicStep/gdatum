'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useTransition } from 'react';

import { Crumb } from '@/components/shell/Crumb';
import { PageContainer } from '@/components/shell/PageContainer';
import { PageHeading } from '@/components/shell/PageHeading';
import { SectionHeading } from '@/components/shell/SectionHeading';
import { StatStrip, StatCard } from '@/components/shell/StatStrip';
import { ErrorState, LoadingState, EmptyState } from '@/components/states/StateBlock';
import { formatPlayers, formatPlayersFull } from '@/i18n/format';
import { localePath } from '@/i18n/paths';
import { usePlatformMeta } from '@/i18n/platforms';
import { useMultiplayerSummaries, useServerSummaries } from '@/lib/api/queries';
import { useI18n } from '@/providers/I18nProvider';

import { ServerRow } from './ServerRow';
import { ServersPagination } from './ServersPagination';
import { ServersToolbar } from './ServersToolbar';
import styles from './ServersView.module.css';

import type { ReadonlyURLSearchParams } from 'next/navigation';

const PAGE_SIZE = 24;

export function ServersView() {
  const params = useSearchParams();
  const platform = params.get('platform') ?? '';
  const { t, locale } = useI18n();

  if (!platform) {
    return (
      <PageContainer>
        <Crumb href={localePath(locale, '/')} label={t.crumbs.allPlatforms} />
        <EmptyState
          title={t.servers.noPlatformTitle}
          description={t.servers.noPlatformDescription}
        />
      </PageContainer>
    );
  }
  return <ServersContent platform={platform} />;
}

// Filter / sort / page live in the URL, not in React state. Three reasons:
// (1) shareable links carry the filtered view; (2) browser back restores
// previous filters for free; (3) consistent with the rest of this app where
// URL is the source of truth (platform, host, locale prefix).
//
// Defaults (`desc`, `false`, `1`) are NOT serialised — we keep the URL clean
// by omitting them. Reads coerce missing/invalid values back to defaults.
function ServersContent({ platform }: { platform: string }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const { t, locale } = useI18n();
  const meta = usePlatformMeta(platform);

  const sort = readSort(params);
  const includeOffline = readIncludeOffline(params);
  const page = readPage(params);

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const next = new URLSearchParams(params.toString());
      for (const [k, v] of Object.entries(updates)) {
        if (v == null) next.delete(k);
        else next.set(k, v);
      }
      const query = next.toString();
      startTransition(() => {
        router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
      });
    },
    [params, pathname, router],
  );

  const setSort = useCallback(
    (next: 'desc' | 'asc') => {
      updateParams({ sort: next === 'asc' ? 'asc' : null, page: null });
    },
    [updateParams],
  );

  const setIncludeOffline = useCallback(
    (next: boolean) => {
      updateParams({ offline: next ? '1' : null, page: null });
    },
    [updateParams],
  );

  const setPage = useCallback(
    (next: number) => {
      updateParams({ page: next <= 1 ? null : String(next) });
    },
    [updateParams],
  );

  const summariesQuery = useMultiplayerSummaries();
  const platformSummary = summariesQuery.data?.find((p) => p.name === platform);

  const serversQuery = useServerSummaries({
    platform,
    limit: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
    playersOrderAsc: sort === 'asc',
    includeOffline,
  });

  const totalKnown = platformSummary?.playersCount ?? 0;
  const list = serversQuery.data ?? [];
  const hasNextPage = list.length === PAGE_SIZE;
  const totalPagesGuess = hasNextPage ? page + 1 : page;
  const showLoading = serversQuery.isLoading || (isPending && list.length === 0);

  return (
    <PageContainer>
      <Crumb href={localePath(locale, '/')} label={t.crumbs.allPlatforms} />
      <PageHeading meta={t.servers.pageMeta} title={meta.label} description={meta.tagline} />

      <StatStrip>
        <StatCard
          label={t.servers.statOnline}
          value={formatPlayers(totalKnown, locale)}
          valueTitle={formatPlayersFull(totalKnown, locale)}
          hint={t.servers.statOnlineHint}
        />
        <StatCard
          label={t.servers.statServersOnPage}
          value={list.length}
          hint={t.servers.statServersOnPageHint(page)}
        />
      </StatStrip>

      <section className={styles.section}>
        <SectionHeading title={t.servers.sectionTitle} />

        <ServersToolbar
          sort={sort}
          onSortChange={setSort}
          includeOffline={includeOffline}
          onIncludeOfflineChange={setIncludeOffline}
        />

        {showLoading ? (
          <LoadingState label={t.servers.loading} />
        ) : serversQuery.isError ? (
          <ErrorState
            title={t.servers.loadFailedTitle}
            description={t.servers.loadFailedDescription}
            onRetry={() => serversQuery.refetch()}
          />
        ) : list.length === 0 ? (
          <EmptyState
            title={t.servers.emptyTitle}
            description={
              includeOffline ? t.servers.emptyAllOffline : t.servers.emptyOnlyOffline
            }
          />
        ) : (
          <>
            <div className={styles.serversGrid}>
              {list.map((s) => (
                <ServerRow key={s.host} platform={platform} server={s} />
              ))}
            </div>
            <ServersPagination page={page} totalPages={totalPagesGuess} onChange={setPage} />
          </>
        )}
      </section>
    </PageContainer>
  );
}

function readSort(params: ReadonlyURLSearchParams): 'desc' | 'asc' {
  return params.get('sort') === 'asc' ? 'asc' : 'desc';
}

function readIncludeOffline(params: ReadonlyURLSearchParams): boolean {
  return params.get('offline') === '1';
}

function readPage(params: ReadonlyURLSearchParams): number {
  const raw = params.get('page');
  if (!raw) return 1;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n >= 1 ? n : 1;
}
