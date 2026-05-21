// English message bundle. This file is the source of truth — `ru.ts` is
// type-checked against the shape declared here.
//
// Conventions:
// - String values for plain text
// - Functions when interpolation or pluralisation is needed
// - Keys grouped by feature/component for easy navigation

export const en = {
  brand: {
    name: 'gdatum',
    homeAria: 'gdatum — go home',
  },
  actions: {
    refresh: 'Refresh',
    refreshing: 'Refreshing…',
    refreshAria: 'Refresh data',
    tryAgain: 'Try again',
  },
  theme: {
    label: 'Theme',
    system: 'System theme',
    light: 'Light theme',
    dark: 'Dark theme',
    aria: (label: string) => `Theme: ${label}. Click to switch.`,
  },
  language: {
    label: 'Language',
    aria: (current: string, next: string) =>
      `Language: ${current}. Click to switch to ${next}.`,
  },
  footer: {
    docs: 'OpenAPI docs',
    github: 'Github',
  },
  states: {
    loading: 'Loading…',
    somethingWrong: 'Something went wrong',
    nothingToShow: 'Nothing to show',
  },
  crumbs: {
    allPlatforms: 'All platforms',
    backToServers: 'Back to servers',
  },
  platforms: {
    pageTitle: 'Multiplayer, live.',
    pageDescription:
      'Every supported platform with its current online and a path to every server.',
    statTotalOnline: 'Total online',
    statPlatforms: 'Platforms',
    sectionTitle: 'Platforms',
    loading: 'Loading platforms…',
    loadFailedTitle: 'Could not load platforms',
    loadFailedDescription: 'The collector might be restarting. Try again in a moment.',
    empty: 'No platforms reported yet',
    cardHint: 'players online',
    cardAria: (label: string, count: string) => `${label}: ${count} players online`,
  },
  servers: {
    pageMeta: 'Platform',
    statOnline: 'Online now',
    statOnlineHint: 'across all servers',
    statServersOnPage: 'Servers on page',
    statServersOnPageHint: (page: number) => `page ${page}`,
    sectionTitle: 'Servers',
    sortLabel: 'Sort by online',
    sortMost: 'Most',
    sortLeast: 'Least',
    includeOffline: 'Show offline servers',
    loading: 'Loading servers…',
    loadFailedTitle: 'Could not load servers',
    loadFailedDescription: 'The platform may not exist or the collector is restarting.',
    emptyTitle: 'No servers to show',
    emptyAllOffline: 'This platform reports no servers at all.',
    emptyOnlyOffline: 'No online servers. Toggle "Show offline servers" to widen the view.',
    noPlatformTitle: 'No platform selected',
    noPlatformDescription: 'Open a platform from the home page to see its servers.',
    rowAria: (count: string) => `${count} players online`,
    paginationPrev: 'Previous page',
    paginationNext: 'Next page',
    paginationAria: 'Servers pagination',
  },
  server: {
    noServerTitle: 'No server selected',
    noServerDescription: "Open a server from a platform's server list.",
    loading: 'Loading server…',
    notFoundTitle: 'Server not found',
    notFoundDescription: 'This host might no longer be tracked.',
    noData: 'No data for this server',
    metaWebsite: 'Website',
    metaUpdated: (relative: string) => `Updated ${relative}`,
    statOnline: 'Online now',
    statOnlineHint: 'live snapshot',
    statGamemode: 'Game mode',
    statStatus: 'Status',
    statusActive: 'Active',
    statusQuiet: 'Quiet',
  },
  chart: {
    title: 'Players online',
    legend: 'Players',
    loading: 'Loading statistics…',
    loadFailedTitle: 'Could not load chart',
    loadFailedDescription: 'No statistics available for this range.',
    emptyTitle: 'Not enough data',
    emptyDescription: 'No data points in this range yet.',
    aria: 'Player count over time',
    rangeSubtitle: (precision: 'perHour' | 'perDay', range: string) =>
      `${precision === 'perDay' ? 'Daily averages' : 'Hourly samples'} · last ${range}`,
    ranges: {
      '24h': '24h',
      '7d': '7 days',
      '30d': '30 days',
      '90d': '90 days',
    },
    tooltipPlayers: (count: string) => `${count} players`,
  },
  platformsMeta: {
    ragemp: {
      label: 'RAGE Multiplayer',
      tagline: 'GTA V multiplayer modification.',
    },
    magestic: {
      label: 'Magestic',
      tagline: 'GTA-style multiplayer platform.',
    },
    fallbackTagline: 'Multiplayer platform.',
  },
};
