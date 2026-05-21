'use client';

import { ServerCrash, Inbox } from '@vega-ui/icons';
import { Spinner, Heading, Text, Button } from '@vega-ui/react';

import { useT } from '@/providers/I18nProvider';

import styles from './StateBlock.module.css';

import type { ReactNode } from 'react';


interface StateBlockProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  role?: 'status' | 'alert' | 'presentation';
  ariaLive?: 'polite' | 'assertive' | 'off';
}

export function StateBlock({
  icon,
  title,
  description,
  action,
  role,
  ariaLive,
}: StateBlockProps) {
  return (
    <div className={styles.stateBlock} role={role} aria-live={ariaLive}>
      {icon && <div className={styles.icon}>{icon}</div>}
      <Heading as="h2" size={4} fontWeight={600}>
        {title}
      </Heading>
      {description && <Text size={3}>{description}</Text>}
      {action}
    </div>
  );
}

export function LoadingState({ label }: { label?: string }) {
  const t = useT();
  return (
    <div className={styles.stateBlock} role="status" aria-live="polite">
      <Spinner size={4} />
      <Text size={3}>{label ?? t.states.loading}</Text>
    </div>
  );
}

export function ErrorState({
  title,
  description,
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  const t = useT();
  return (
    <StateBlock
      role="alert"
      ariaLive="assertive"
      icon={<ServerCrash size={22} />}
      title={title ?? t.states.somethingWrong}
      description={description}
      action={
        onRetry ? (
          <Button variant="secondary" appearance="outline" size="sm" onClick={onRetry}>
            {t.actions.tryAgain}
          </Button>
        ) : null
      }
    />
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
}) {
  const t = useT();
  return (
    <StateBlock
      icon={<Inbox size={22} />}
      title={title ?? t.states.nothingToShow}
      description={description}
      action={action}
    />
  );
}
