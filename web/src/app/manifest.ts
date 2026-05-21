import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'gdatum — multiplayer server stats',
    short_name: 'gdatum',
    description:
      'Live player counts and historical activity for GTA RP, alt:V, RAGE MP and MAJESTIC servers.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0d0f14',
    theme_color: '#26C9FF',
    orientation: 'portrait',
    categories: ['games', 'utilities'],
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
