import { Suspense } from 'react';

import { ServerView } from '@/components/server/ServerView';
import { PageContainer } from '@/components/shell/PageContainer';
import { LoadingState } from '@/components/states/StateBlock';
import { buildPageMetadata } from '@/i18n/seo';

import type { Metadata } from 'next';

export const metadata: Metadata = buildPageMetadata('ru', 'server');

export default function RuServerPage() {
  return (
    <Suspense
      fallback={
        <PageContainer>
          <LoadingState />
        </PageContainer>
      }
    >
      <ServerView />
    </Suspense>
  );
}
