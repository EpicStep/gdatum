'use client';

import { Moon, Sun, Monitor } from '@vega-ui/icons';
import { IconButton } from '@vega-ui/react';

import { useT } from '@/providers/I18nProvider';
import { useTheme, type ThemeChoice } from '@/providers/ThemeProvider';

const ORDER: ThemeChoice[] = ['system', 'light', 'dark'];

export function ThemeToggle() {
  const { choice, setChoice } = useTheme();
  const t = useT();

  const next = ORDER[(ORDER.indexOf(choice) + 1) % ORDER.length];
  const label =
    choice === 'system' ? t.theme.system : choice === 'light' ? t.theme.light : t.theme.dark;

  return (
    <IconButton
      variant="secondary"
      appearance="ghost"
      size="md"
      aria-label={t.theme.aria(label)}
      title={`${t.theme.label}: ${label}`}
      onClick={() => setChoice(next)}
    >
      {choice === 'system' ? (
        <Monitor size={18} />
      ) : choice === 'light' ? (
        <Sun size={18} />
      ) : (
        <Moon size={18} />
      )}
    </IconButton>
  );
}
