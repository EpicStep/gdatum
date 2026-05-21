import { PlatformsView } from '@/components/platforms/PlatformsView';
import { buildPageMetadata } from '@/i18n/seo';

import type { Metadata } from 'next';

export const metadata: Metadata = buildPageMetadata('ru', 'home');

export default function RuHomePage() {
  return <PlatformsView />;
}
