
import { Heading, Text } from '@vega-ui/react';

import styles from './PageHeading.module.css';

import type { ReactNode } from 'react';

interface PageHeadingProps {
  title: string;
  description?: string;
  meta?: ReactNode;
}

export function PageHeading({ title, description, meta }: PageHeadingProps) {
  return (
    <div className={styles.pageHeading}>
      {meta && <div className={styles.meta}>{meta}</div>}
      <Heading as="h1" size={8} fontWeight={700} className={styles.title}>
        {title}
      </Heading>
      {description && (
        <Text size={3} className={styles.description}>
          {description}
        </Text>
      )}
    </div>
  );
}
