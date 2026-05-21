'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

export type ThemeChoice = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

interface ThemeContextValue {
  choice: ThemeChoice;
  resolved: ResolvedTheme;
  setChoice: (next: ThemeChoice) => void;
}

const STORAGE_KEY = 'gdatum-theme';
const CHOICE_CHANGE = 'gdatum-theme:change';

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readStored(): ThemeChoice {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'system') return raw;
  } catch {
    // storage might be disabled
  }
  return 'system';
}

function subscribeStored(cb: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) cb();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(CHOICE_CHANGE, cb);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CHOICE_CHANGE, cb);
  };
}

function readSystem(): ResolvedTheme {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function subscribeSystem(cb: () => void): () => void {
  const mq = window.matchMedia('(prefers-color-scheme: light)');
  mq.addEventListener('change', cb);
  return () => {
    mq.removeEventListener('change', cb);
  };
}

function applyTheme(resolved: ResolvedTheme): void {
  const root = document.documentElement;
  root.classList.toggle('light', resolved === 'light');
  root.classList.toggle('dark', resolved === 'dark');
  root.dataset.theme = resolved;
  root.style.colorScheme = resolved;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // SSR/SSG snapshots are intentional defaults. The inline bootstrap script
  // in <head> writes the correct class on <html> before React hydrates, so
  // the visible theme is right even though React's first paint runs with
  // these placeholders.
  const choice = useSyncExternalStore<ThemeChoice>(
    subscribeStored,
    readStored,
    () => 'system',
  );
  const systemResolved = useSyncExternalStore<ResolvedTheme>(
    subscribeSystem,
    readSystem,
    () => 'dark',
  );

  const resolved: ResolvedTheme = choice === 'system' ? systemResolved : choice;

  // Keep DOM in sync if the OS preference flips while choice === 'system'.
  // This effect only writes to DOM — never schedules a React render.
  useEffect(() => {
    if (choice !== 'system') return;
    applyTheme(systemResolved);
  }, [choice, systemResolved]);

  const setChoice = useCallback((next: ThemeChoice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage might be disabled
    }
    const nextResolved: ResolvedTheme = next === 'system' ? readSystem() : next;
    applyTheme(nextResolved);
    window.dispatchEvent(new Event(CHOICE_CHANGE));
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ choice, resolved, setChoice }),
    [choice, resolved, setChoice],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside <ThemeProvider>');
  }
  return ctx;
}
