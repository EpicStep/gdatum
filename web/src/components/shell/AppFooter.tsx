'use client';

import { BookOpen } from '@vega-ui/icons';
import { Link, Text } from '@vega-ui/react';

import { useT } from '@/providers/I18nProvider';

import styles from './AppFooter.module.css';

// Inlined because lucide-react@1.x removed brand icons; vega-ui doesn't
// ship a Github mark either. Path is the official GitHub octocat.
function GithubMark({ size = 14 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={styles.linkIconLead}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.34.95.1-.74.4-1.24.73-1.53-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56C20.71 21.38 24 17.08 24 12 24 5.65 18.85.5 12 .5Z" />
    </svg>
  );
}

export function AppFooter() {
  const t = useT();
  return (
    <footer className={styles.appFooter}>
      <div className={styles.inner}>
        <Text size={1}>© {new Date().getFullYear()} Stepan Rabotkin</Text>
        <div className={styles.links}>
          <Link href="/docs">
            <BookOpen size={14} className={styles.linkIconLead} />
            {t.footer.docs}
          </Link>
          <Link href="https://github.com/EpicStep/gdatum" target="_blank" rel="noreferrer noopener">
            <GithubMark />
            {t.footer.github}
          </Link>
        </div>
      </div>
    </footer>
  );
}
