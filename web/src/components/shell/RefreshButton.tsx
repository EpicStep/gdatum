'use client';

import { useIsFetching, useQueryClient } from '@tanstack/react-query';
import { RefreshCw } from '@vega-ui/icons';
import { IconButton } from '@vega-ui/react';

import { useT } from '@/providers/I18nProvider';

import styles from './RefreshButton.module.css';

export function RefreshButton() {
  const queryClient = useQueryClient();
  const isFetching = useIsFetching() > 0;
  const t = useT();

  const handleClick = () => {
    void queryClient.invalidateQueries();
  };

  return (
    <IconButton
      variant="secondary"
      appearance="ghost"
      size="md"
      aria-label={t.actions.refreshAria}
      aria-busy={isFetching}
      title={t.actions.refresh}
      onClick={handleClick}
      disabled={isFetching}
    >
      <RefreshCw size={18} className={isFetching ? styles.spinning : undefined} />
    </IconButton>
  );
}
