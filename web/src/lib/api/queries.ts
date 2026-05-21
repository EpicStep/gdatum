import { useQuery } from '@tanstack/react-query';

import { api } from './client';

import type { StatisticsPrecision } from './client';

// The upstream collector writes once per hour, so background polling would
// burn requests for nothing. We keep results fresh for 5 minutes (long
// enough to feel snappy on navigation, short enough to refetch after a
// real gap) and rely on the manual refresh button for explicit updates.
const STALE_TIME = 5 * 60_000;

export function useMultiplayerSummaries() {
  return useQuery({
    queryKey: ['multiplayer-summaries'],
    queryFn: async ({ signal }) => {
      const { data, error } = await api.GET('/multiplayers/summaries', { signal });
      if (error) throw new Error('Failed to load platforms');
      return data ?? [];
    },
    staleTime: STALE_TIME,
  });
}

interface ListServersOpts {
  platform: string;
  limit?: number;
  offset?: number;
  playersOrderAsc?: boolean;
  includeOffline?: boolean;
}

export function useServerSummaries(opts: ListServersOpts) {
  return useQuery({
    queryKey: ['server-summaries', opts],
    enabled: Boolean(opts.platform),
    queryFn: async ({ signal }) => {
      const { data, error } = await api.GET('/multiplayer/{multiplayerName}/servers', {
        params: {
          path: { multiplayerName: opts.platform },
          query: {
            limit: opts.limit,
            offset: opts.offset,
            playersOrderAsc: opts.playersOrderAsc,
            includeOffline: opts.includeOffline,
          },
        },
        signal,
      });
      if (error) throw new Error('Failed to load servers');
      return data ?? [];
    },
    staleTime: STALE_TIME,
  });
}

interface GetServerOpts {
  platform: string;
  host: string;
}

export function useServer(opts: GetServerOpts) {
  return useQuery({
    queryKey: ['server', opts],
    enabled: Boolean(opts.platform && opts.host),
    queryFn: async ({ signal }) => {
      const { data, error } = await api.GET(
        '/multiplayer/{multiplayerName}/server/{serverHost}',
        {
          params: { path: { multiplayerName: opts.platform, serverHost: opts.host } },
          signal,
        },
      );
      if (error) throw new Error('Server not found');
      return data;
    },
    staleTime: STALE_TIME,
  });
}

interface ListStatisticsOpts {
  platform: string;
  host: string;
  from: string;
  to: string;
  precision?: StatisticsPrecision;
}

export function useServerStatistics(opts: ListStatisticsOpts) {
  return useQuery({
    queryKey: ['server-statistics', opts],
    enabled: Boolean(opts.platform && opts.host && opts.from && opts.to),
    queryFn: async ({ signal }) => {
      const { data, error } = await api.GET(
        '/multiplayer/{multiplayerName}/server/{serverHost}/statistics',
        {
          params: {
            path: { multiplayerName: opts.platform, serverHost: opts.host },
            query: { from: opts.from, to: opts.to, precision: opts.precision },
          },
          signal,
        },
      );
      if (error) throw new Error('Failed to load statistics');
      return data ?? [];
    },
    staleTime: STALE_TIME,
  });
}
