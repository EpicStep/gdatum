import { PlatformsView } from '@/components/platforms/PlatformsView';
import { buildPageMetadata } from '@/i18n/seo';

import type { Metadata } from 'next';

export const metadata: Metadata = buildPageMetadata('en', 'home');

export default function HomePage() {
  return <PlatformsView />;
}
