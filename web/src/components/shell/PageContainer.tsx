import styles from './PageContainer.module.css';

import type { ReactNode } from 'react';


interface PageContainerProps {
  children: ReactNode;
  tight?: boolean;
}

export function PageContainer({ children, tight }: PageContainerProps) {
  return (
    <div className={tight ? `${styles.pageContainer} ${styles.pageContainerTight}` : styles.pageContainer}>
      {children}
    </div>
  );
}
