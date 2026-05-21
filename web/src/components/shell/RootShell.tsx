// Shared root layout for both locales. Each locale's app/<group>/layout.tsx
// renders this with its own `locale` prop — that gives us per-locale
// <html lang>, JSON-LD, and I18nProvider initial state while keeping every-
// thing else (providers, header, footer, theme bootstrap script) identical.

import '@vega-ui/theme-core';
import '@vega-ui/react/style.css';
import '@/app/globals.css';

import { AppFooter } from '@/components/shell/AppFooter';
import { AppHeader } from '@/components/shell/AppHeader';
import { buildJsonLd } from '@/i18n/seo';
import type { Locale } from '@/i18n/types';
import { I18nProvider } from '@/providers/I18nProvider';
import { QueryProvider } from '@/providers/QueryProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';

import styles from './RootShell.module.css';

import type { ReactNode } from 'react';

interface RootShellProps {
  locale: Locale;
  children: ReactNode;
}

// Critical: this script must run before first paint to avoid a flash. The
// previous version only ADDED the resolved class — leaving both `dark` and
// `light` on <html> at paint time (JSX hard-codes `dark`). vega-ui's theme
// CSS imports dark.css after light.css, so dark won the cascade and a
// light-mode user saw a ~300ms black-then-light flicker before
// ThemeProvider's useEffect cleaned it up.
const themeBootstrap = `
(function(){
  try {
    var stored = localStorage.getItem('gdatum-theme');
    var sys = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    var resolved = (stored === 'light' || stored === 'dark') ? stored : sys;
    var html = document.documentElement;
    html.classList.remove('light', 'dark');
    html.classList.add(resolved);
    html.dataset.theme = resolved;
    html.style.colorScheme = resolved;
  } catch(_) {
    /* Storage or matchMedia disabled. Leave the JSX-default dark class. */
  }
})();
`;

export function RootShell({ locale, children }: RootShellProps) {
  const jsonLd = buildJsonLd(locale);
  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="brand-gdatum">
        <I18nProvider initialLocale={locale}>
          <ThemeProvider>
            <QueryProvider>
              <div className={styles.appShell}>
                <AppHeader />
                <main className={styles.appShellMain}>{children}</main>
                <AppFooter />
              </div>
            </QueryProvider>
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
