import { RootShell } from '@/components/shell/RootShell';
import { buildRootMetadata } from '@/i18n/seo';

import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = buildRootMetadata('ru');

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0d0f14' },
  ],
};

export default function RuRootLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="ru">{children}</RootShell>;
}
