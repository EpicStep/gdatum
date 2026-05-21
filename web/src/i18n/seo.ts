// Centralised SEO copy + Metadata/JSON-LD builders so that EN and RU stay in
// lockstep. Each locale ships its own statically-rendered HTML at /(en) and
// /ru respectively, with locale-specific <title>, <meta>, OG, Twitter, and
// JSON-LD. hreflang cross-links every page to its sibling.

import type { Locale } from './types';
import type { Metadata } from 'next';


const SITE_URL = 'https://gdatum.epicstep.dev';
const SITE_NAME = 'gdatum';

export type PageKey = 'home' | 'servers' | 'server';

interface PageCopy {
  title: string;
  description: string;
}

interface LocaleCopy {
  ogLocale: string;
  altOgLocale: string[];
  htmlLang: string;
  keywords: string[];
  home: PageCopy;
  servers: PageCopy;
  server: PageCopy;
  ogImageAlt: string;
  webappBrowserReq: string;
  webappFeatures: string[];
}

const COPY: Record<Locale, LocaleCopy> = {
  en: {
    ogLocale: 'en_US',
    altOgLocale: ['ru_RU'],
    htmlLang: 'en',
    keywords: [
      // primary intent
      'gta rp',
      'gta rp servers',
      'gta rp server list',
      'gta 5 rp',
      'gta v rp',
      'gta online rp',
      'gta roleplay',
      // platforms
      'altv',
      'alt:v',
      'alt-v',
      'alt v servers',
      'altv servers',
      'rage mp',
      'rage multiplayer',
      'ragemp',
      'rage mp servers',
      'majestic',
      'majestic rp',
      'magestic',
      // tool / analytics
      'gta rp player count',
      'gta rp online',
      'gta multiplayer stats',
      'gta server tracker',
      'gta server monitor',
      'gta rp servers online now',
      'gta rp population',
    ],
    home: {
      title: 'gdatum — GTA RP, alt:V, RAGE MP & MAJESTIC server stats, live',
      description:
        'Live player counts and historical activity charts for every GTA RP server on alt:V, RAGE Multiplayer (RAGE MP), MAJESTIC and other GTA V multiplayer platforms. See which servers are online, how busy they are right now, and how they trend over 24 hours, 7, 30 or 90 days.',
    },
    servers: {
      title: 'Servers — every GTA RP, alt:V, RAGE MP & MAJESTIC server, live',
      description:
        'Browse every multiplayer server on a chosen platform — GTA RP, alt:V, RAGE Multiplayer (RAGE MP), MAJESTIC and more. Sort by current online, include offline, paginate. Updated hourly.',
    },
    server: {
      title: 'Server detail — live online & historical players',
      description:
        'Per-server view for any GTA RP, alt:V, RAGE MP or MAJESTIC host: live player count, gamemode, language, last seen, plus a 24h / 7d / 30d / 90d activity chart.',
    },
    ogImageAlt: 'gdatum — live multiplayer server stats',
    webappBrowserReq: 'Requires JavaScript and a modern browser.',
    webappFeatures: [
      'Live GTA RP player counts',
      'RAGE Multiplayer (RAGE MP) server statistics',
      'alt:V server statistics',
      'MAJESTIC server statistics',
      'Historical player activity (24h, 7d, 30d, 90d)',
      'Public OpenAPI for every metric',
    ],
  },
  ru: {
    ogLocale: 'ru_RU',
    altOgLocale: ['en_US'],
    htmlLang: 'ru',
    keywords: [
      // основа
      'гта рп',
      'gta rp',
      'gta рп',
      'гта 5 рп',
      'gta 5 рп',
      'гта рп сервера',
      'гта 5 рп сервера',
      'gta rp сервера',
      'гта роллплей',
      'роллплей гта',
      'rp сервера гта',
      // платформы
      'altv',
      'альт в',
      'альт-в',
      'altv сервера',
      'альт в сервера',
      'rage mp',
      'rage multiplayer',
      'rage mp сервера',
      'рейдж мп',
      'рейдж мп сервера',
      'ragemp',
      'majestic',
      'мажестик',
      'мажестик рп',
      'magestic',
      // intent
      'онлайн серверов гта',
      'статистика серверов гта',
      'счётчик игроков gta rp',
      'мониторинг серверов гта',
      'топ серверов гта рп',
      'gta rp онлайн',
      'мультиплеер gta',
      'мультиплеер гта 5',
      'gta 5 онлайн',
    ],
    home: {
      title: 'gdatum — статистика серверов GTA RP, alt:V, RAGE MP и Majestic онлайн',
      description:
        'Онлайн-счётчики и графики истории для каждого сервера GTA RP на alt:V, RAGE Multiplayer (RAGE MP), Majestic и других платформах мультиплеера GTA V. Смотрите, какие сервера онлайн прямо сейчас, сколько на них игроков и как менялся онлайн за 24 часа, 7 дней, 30 или 90 дней.',
    },
    servers: {
      title: 'Серверы — все сервера GTA RP, alt:V, RAGE MP и Majestic онлайн',
      description:
        'Все сервера выбранной платформы — GTA RP, alt:V, RAGE Multiplayer (RAGE MP), Majestic и другие. Сортировка по онлайну, фильтр офлайн-серверов, постраничная навигация. Обновляется раз в час.',
    },
    server: {
      title: 'Сервер — текущий онлайн и история игроков',
      description:
        'Карточка сервера для любого хоста GTA RP, alt:V, RAGE MP или Majestic: текущий онлайн, режим, язык, время последнего опроса плюс график активности за 24 часа, 7, 30 или 90 дней.',
    },
    ogImageAlt: 'gdatum — статистика мультиплеерных серверов в реальном времени',
    webappBrowserReq: 'Требуется JavaScript и современный браузер.',
    webappFeatures: [
      'Текущий онлайн на серверах GTA RP',
      'Статистика серверов RAGE Multiplayer (RAGE MP)',
      'Статистика серверов alt:V',
      'Статистика серверов Majestic',
      'История активности игроков (24 часа, 7, 30 и 90 дней)',
      'Публичное OpenAPI для каждой метрики',
    ],
  },
};

const PAGE_PATH: Record<PageKey, string> = {
  home: '',
  servers: '/servers',
  server: '/server',
};

export function pathFor(locale: Locale, page: PageKey): string {
  const prefix = locale === 'ru' ? '/ru' : '';
  const suffix = PAGE_PATH[page];
  const out = `${prefix}${suffix}`;
  return out || '/';
}

function urlFor(locale: Locale, page: PageKey): string {
  return `${SITE_URL}${pathFor(locale, page)}`;
}

export function buildPageMetadata(locale: Locale, page: PageKey): Metadata {
  const copy = COPY[locale];
  const pageCopy = copy[page];
  const canonical = urlFor(locale, page);
  const enUrl = urlFor('en', page);
  const ruUrl = urlFor('ru', page);

  return {
    title: pageCopy.title,
    description: pageCopy.description,
    keywords: copy.keywords,
    alternates: {
      canonical,
      languages: {
        en: enUrl,
        ru: ruUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      type: 'website',
      locale: copy.ogLocale,
      alternateLocale: copy.altOgLocale,
      url: canonical,
      siteName: SITE_NAME,
      title: pageCopy.title,
      description: pageCopy.description,
      images: [
        {
          url: '/og.png',
          width: 1200,
          height: 630,
          alt: copy.ogImageAlt,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageCopy.title,
      description: pageCopy.description,
      images: ['/og.png'],
      creator: '@epicstep',
    },
  };
}

// Root metadata applied via the per-locale layout.tsx — covers fields that
// don't change page-to-page (icons, manifest, robots, applicationName, etc.)
// and a default title for unmatched routes.
export function buildRootMetadata(locale: Locale): Metadata {
  const copy = COPY[locale];
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: copy.home.title,
      template: '%s · gdatum',
    },
    description: copy.home.description,
    applicationName: SITE_NAME,
    authors: [{ name: 'Stepan Rabotkin', url: 'https://github.com/EpicStep' }],
    creator: 'Stepan Rabotkin',
    publisher: SITE_NAME,
    category: 'gaming',
    generator: 'Next.js',
    referrer: 'origin-when-cross-origin',
    formatDetection: { email: false, address: false, telephone: false },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: {
      icon: [
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/icon.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
      shortcut: '/icon.svg',
    },
    manifest: '/manifest.webmanifest',
    appleWebApp: {
      capable: true,
      statusBarStyle: 'black-translucent',
      title: SITE_NAME,
    },
  };
}

export function buildJsonLd(locale: Locale): object {
  const copy = COPY[locale];
  const homeUrl = urlFor(locale, 'home');
  const enHome = urlFor('en', 'home');
  const ruHome = urlFor('ru', 'home');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${homeUrl}#website`,
        url: homeUrl,
        name: SITE_NAME,
        description: copy.home.description,
        inLanguage: copy.htmlLang,
        keywords: copy.keywords.join(', '),
        publisher: { '@id': `${SITE_URL}#publisher` },
        sameAs: [enHome, ruHome].filter((u) => u !== homeUrl),
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}#publisher`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/icon.png`,
          width: 512,
          height: 512,
        },
        founder: {
          '@type': 'Person',
          name: 'Stepan Rabotkin',
          url: 'https://github.com/EpicStep',
        },
        sameAs: ['https://github.com/EpicStep/gdatum'],
      },
      {
        '@type': 'WebApplication',
        '@id': `${homeUrl}#webapp`,
        name: SITE_NAME,
        url: homeUrl,
        applicationCategory: 'GameApplication',
        applicationSubCategory: 'GTA RP server tracker',
        operatingSystem: 'Any',
        browserRequirements: copy.webappBrowserReq,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: copy.webappFeatures,
        isAccessibleForFree: true,
        inLanguage: copy.htmlLang,
      },
    ],
  };
}

export const SITE_URLS = {
  base: SITE_URL,
  name: SITE_NAME,
};
