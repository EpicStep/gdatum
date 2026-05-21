import { Text } from '@vega-ui/react';

import styles from './SectionHeading.module.css';

import type { ReactNode } from 'react';

interface SectionHeadingProps {
  title: string;
  trailing?: ReactNode;
}

export function SectionHeading({ title, trailing }: SectionHeadingProps) {
  return (
    <div className={styles.sectionHeading}>
      <Text size={1} fontWeight={600} className={styles.title}>
        {title}
      </Text>
      {trailing && <span className={styles.trailing}>{trailing}</span>}
    </div>
  );
}
