import { Suspense } from 'react';

import { ServersView } from '@/components/servers/ServersView';
import { PageContainer } from '@/components/shell/PageContainer';
import { LoadingState } from '@/components/states/StateBlock';
import { buildPageMetadata } from '@/i18n/seo';

import type { Metadata } from 'next';

export const metadata: Metadata = buildPageMetadata('en', 'servers');

export default function ServersPage() {
  return (
    <Suspense
      fallback={
        <PageContainer>
          <LoadingState />
        </PageContainer>
      }
    >
      <ServersView />
    </Suspense>
  );
}
