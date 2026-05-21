import createClient from 'openapi-fetch';

import type { paths, components } from './schema';

// NEXT_PUBLIC_* env vars are inlined at build time by Next.js. The previous
// `typeof process !== 'undefined'` guard was defensive against a runtime
// that doesn't exist for client bundles.
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? '/api';

export const api = createClient<paths>({
  baseUrl: BASE_URL,
});

export type MultiplayerSummary = components['schemas']['MultiplayerSummary'];
export type ServerSummary = components['schemas']['ServerSummary'];
export type DetailedServer = components['schemas']['DetailedServer'];
export type ServerStatisticPoint = components['schemas']['ServerStatisticPoint'];

export type StatisticsPrecision = 'perHour' | 'perDay';
