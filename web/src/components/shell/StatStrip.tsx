import styles from './StatStrip.module.css';

import type { ReactNode } from 'react';


interface StatStripProps {
  ariaLabel?: string;
  children: ReactNode;
}

export function StatStrip({ ariaLabel, children }: StatStripProps) {
  return (
    <div className={styles.statStrip} aria-label={ariaLabel}>
      {children}
    </div>
  );
}

interface StatCardProps {
  icon?: ReactNode;
  label: string;
  value: ReactNode;
  valueTitle?: string;
  hint?: ReactNode;
  valueClassName?: string;
}

export function StatCard({
  icon,
  label,
  value,
  valueTitle,
  hint,
  valueClassName,
}: StatCardProps) {
  return (
    <div className={styles.statCard}>
      <div className={styles.label}>
        {icon && <span className={styles.icon}>{icon}</span>}
        {label}
      </div>
      <div
        className={valueClassName ? `${styles.value} ${valueClassName}` : styles.value}
        title={valueTitle}
      >
        {value}
      </div>
      {hint && <div className={styles.hint}>{hint}</div>}
    </div>
  );
}
