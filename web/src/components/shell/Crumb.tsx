
import { ArrowLeft } from '@vega-ui/icons';
import { Text } from '@vega-ui/react';
import Link from 'next/link';

import styles from './Crumb.module.css';

interface CrumbProps {
  href: string;
  label: string;
}

export function Crumb({ href, label }: CrumbProps) {
  return (
    <Link href={href} className={styles.crumb}>
      <ArrowLeft size={14} aria-hidden="true" />
      <Text size={2}>{label}</Text>
    </Link>
  );
}
