// Generate PNG flavours of the master SVGs.
//
// - src/app/icon.svg (master)        -> src/app/apple-icon.png (180x180, Safari/iOS)
//                                    -> src/app/icon.png (192x192, Android/PWA)
// - scripts/og.svg (master)          -> public/og.png (1200x630, social previews)
//
// Run with: pnpm gen:assets
// Sharp is a transitive dep via Next.js; no extra install needed.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

const tasks = [
  {
    src: path.join(root, 'src/app/icon.svg'),
    out: path.join(root, 'src/app/apple-icon.png'),
    size: 180,
    description: 'Safari/iOS apple-touch-icon (180×180)',
  },
  {
    src: path.join(root, 'src/app/icon.svg'),
    out: path.join(root, 'src/app/icon.png'),
    size: 512,
    description: 'PWA/Android icon (512×512)',
  },
  {
    src: path.join(root, 'scripts/og.svg'),
    out: path.join(root, 'public/og.png'),
    width: 1200,
    height: 630,
    description: 'OG image (1200×630)',
  },
];

await mkdir(path.join(root, 'public'), { recursive: true });

for (const task of tasks) {
  const svg = await readFile(task.src);
  const pipeline = sharp(svg, { density: 384 });
  const sized = task.width != null && task.height != null
    ? pipeline.resize(task.width, task.height, { fit: 'cover' })
    : pipeline.resize(task.size, task.size);
  const buf = await sized.png({ compressionLevel: 9 }).toBuffer();
  await writeFile(task.out, buf);
  console.log(`✓ ${path.relative(root, task.out)} — ${task.description}`);
}

console.log('done');
