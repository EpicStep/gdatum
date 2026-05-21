'use client';

import {
  SegmentedControl,
  SegmentedControlItem,
  SegmentedControlIndicator,
  SegmentedControlItemHiddenInput,
  Checkbox,
  CheckboxHiddenInput,
  CheckboxIndicator,
  CheckboxCheckedIcon,
  Text,
} from '@vega-ui/react';

import { useT } from '@/providers/I18nProvider';

import styles from './ServersToolbar.module.css';

interface ServersToolbarProps {
  sort: 'desc' | 'asc';
  onSortChange: (next: 'desc' | 'asc') => void;
  includeOffline: boolean;
  onIncludeOfflineChange: (next: boolean) => void;
}

export function ServersToolbar({
  sort,
  onSortChange,
  includeOffline,
  onIncludeOfflineChange,
}: ServersToolbarProps) {
  const t = useT();
  return (
    <div className={styles.toolbar} role="group" aria-label={t.servers.sectionTitle}>
      <div className={styles.group}>
        <Text size={2} className={styles.sortLabel}>
          {t.servers.sortLabel}
        </Text>
        <SegmentedControl
          name="server-sort"
          size="sm"
          variant="primary"
          value={sort}
          onChange={(e) => onSortChange(e.target.value === 'asc' ? 'asc' : 'desc')}
        >
          <SegmentedControlIndicator />
          <SegmentedControlItem value="desc">
            <SegmentedControlItemHiddenInput />
            {t.servers.sortMost}
          </SegmentedControlItem>
          <SegmentedControlItem value="asc">
            <SegmentedControlItemHiddenInput />
            {t.servers.sortLeast}
          </SegmentedControlItem>
        </SegmentedControl>
      </div>

      <div className={styles.group}>
        <Checkbox
          size="sm"
          checked={includeOffline}
          onChangeChecked={onIncludeOfflineChange}
          className={styles.checkbox}
        >
          <CheckboxHiddenInput />
          <CheckboxIndicator>
            <CheckboxCheckedIcon />
          </CheckboxIndicator>
          <Text size={2}>{t.servers.includeOffline}</Text>
        </Checkbox>
      </div>
    </div>
  );
}
