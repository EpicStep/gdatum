import { useT } from '@/providers/I18nProvider';

import type { Messages } from './types';

type KnownPlatform = keyof Messages['platformsMeta'] extends infer K
  ? K extends 'fallbackTagline'
    ? never
    : K
  : never;

interface PlatformMeta {
  label: string;
  tagline: string;
}

const KNOWN: readonly KnownPlatform[] = ['ragemp', 'magestic'];

function isKnown(name: string): name is KnownPlatform {
  return KNOWN.some((k) => k === name);
}

function titleCase(value: string): string {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function usePlatformMeta(name: string): PlatformMeta {
  const t = useT();
  const lower = name.toLowerCase();
  if (isKnown(lower)) {
    return t.platformsMeta[lower];
  }
  return {
    label: titleCase(name),
    tagline: t.platformsMeta.fallbackTagline,
  };
}
