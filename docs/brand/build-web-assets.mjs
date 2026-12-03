/* global console, process, Buffer */
// Generates the web icon set and the default social share image in public/.
// Run: node docs/brand/build-web-assets.mjs
//
// Icons come from the logo SVGs (edit docs/brand/build-logos.mjs, never the PNGs):
//   favicon.svg, favicon.ico (16+32+48), apple-touch-icon.png (180),
//   icon-192.png, icon-512.png, icon-maskable-512.png
// The share card is docs/brand/social/og-default.html rendered at 1200×630 by headless
// Chrome (so it uses the real brand fonts) → public/og/og-default.png.
//
// Requires sharp (installed with Astro) and Google Chrome. Set CHROME_PATH to override.

import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const BRAND = dirname(fileURLToPath(import.meta.url));
const ROOT = join(BRAND, '..', '..');
const PUBLIC = join(ROOT, 'public');
const LOGOS = join(BRAND, 'logos');
const INK = '#26215C';

const CHROME =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const png = (svg, size) => sharp(svg, { density: 1200 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

/** App icon with its rounded corners squared off, scaled into the maskable safe zone. */
async function maskableIcon(size) {
  const inner = Math.round(size * 0.8);
  const glyph = await png(readFileSync(join(LOGOS, 'ribo-app-icon.svg')), inner);
  return sharp({ create: { width: size, height: size, channels: 4, background: INK } })
    .composite([{ input: glyph, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** ICO container holding PNG-encoded images (supported by every current browser). */
function encodeIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

async function buildIcons() {
  const favicon = readFileSync(join(LOGOS, 'ribo-favicon.svg'));
  const appIcon = readFileSync(join(LOGOS, 'ribo-app-icon.svg'));

  copyFileSync(join(LOGOS, 'ribo-favicon.svg'), join(PUBLIC, 'favicon.svg'));
  const icoImages = await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(favicon, size) })));
  writeFileSync(join(PUBLIC, 'favicon.ico'), encodeIco(icoImages));

  writeFileSync(join(PUBLIC, 'apple-touch-icon.png'), await maskableIcon(180));
  writeFileSync(join(PUBLIC, 'icon-192.png'), await png(appIcon, 192));
  writeFileSync(join(PUBLIC, 'icon-512.png'), await png(appIcon, 512));
  writeFileSync(join(PUBLIC, 'icon-maskable-512.png'), await maskableIcon(512));
}

async function buildShareImage() {
  if (!existsSync(CHROME)) throw new Error(`Chrome not found at ${CHROME}; set CHROME_PATH.`);
  mkdirSync(join(PUBLIC, 'og'), { recursive: true });
  const raw = join(PUBLIC, 'og', 'og-default.raw.png');
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    '--virtual-time-budget=8000',
    '--allow-file-access-from-files',
    `--screenshot=${raw}`,
    `file://${join(BRAND, 'social', 'og-default.html')}`,
  ]);
  await sharp(raw).resize(1200, 630).png({ compressionLevel: 9, palette: false }).toFile(join(PUBLIC, 'og', 'og-default.png'));
  rmSync(raw);
}

await buildIcons();
await buildShareImage();
console.log('Wrote favicon.svg, favicon.ico, apple-touch-icon.png, icon-*.png, og/og-default.png to public/');
