/* global console */
// Generates every Ribo logo file in docs/brand/logos/ from one geometry.
// Run: node docs/brand/build-logos.mjs
//
// The wordmark is custom monoline lettering (no font dependency). Units: x-height = 100,
// stroke = 26, baseline at y = 170. The word is cut horizontally through the middle of the
// x-height (option A, even cut): the large subunit on top, the small subunit below, and the
// mRNA ribbon runs through the cut across the whole word. Amino-acid beads leave after the "o".

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'logos');
mkdirSync(join(OUT, 'misuse'), { recursive: true });

export const COLORS = {
  lilac: '#7F77DD', // large subunit
  violet: '#534AB7', // small subunit
  ink: '#26215C', // deep ribo
  amber: '#EF9F27', // mRNA
  coral: '#D85A30', // amino acids
  mist: '#EEEDFE',
  haze: '#AFA9EC', // large subunit on dark
  coralLight: '#F0997B', // amino acids on dark
  white: '#FFFFFF',
};

const CUT_TOP = 114;
const CUT_BOTTOM = 126;
const STROKE = 26;

// Letter skeletons (stroked with round caps). The i dot is filled.
const LETTERS =
  '<path d="M33 83V157M33 128A40 45 0 0 1 73 83M117 83V157M163 33V157"/>' +
  '<circle cx="200" cy="120" r="37"/><circle cx="320" cy="120" r="37"/>';
const I_DOT = (fill) => `<circle cx="117" cy="38" r="15" stroke="none" fill="${fill}"/>`;

const wave = (x0, y, segments, seg, amp) =>
  `M${x0} ${y}q${seg / 2} ${-amp} ${seg} 0` + `t${seg} 0`.repeat(segments - 1);

const BEADS = [
  [386, 120],
  [403, 115],
  [417, 104],
  [426, 89],
];

function wordmark({
  top,
  bottom,
  ribbon,
  bead,
  showRibbon = true,
  showBeads = true,
  ribbonWidth = 4.5,
  amp = 5,
  cut = true,
  ribbonY = 120,
  extra = '',
  title = 'ribo',
}) {
  const width = showBeads ? 450 : 390;
  const height = ribbonY > 170 ? 210 : 190;
  const clips = cut
    ? `<clipPath id="ribo-top"><rect width="${width}" height="${CUT_TOP}"/></clipPath>` +
      `<clipPath id="ribo-bottom"><rect y="${CUT_BOTTOM}" width="${width}" height="${height}"/></clipPath>`
    : '';
  const letters = cut
    ? `<g fill="none" stroke="${top}" stroke-width="${STROKE}" stroke-linecap="round" clip-path="url(#ribo-top)">${LETTERS}${I_DOT(top)}</g>` +
      `<g fill="none" stroke="${bottom}" stroke-width="${STROKE}" stroke-linecap="round" clip-path="url(#ribo-bottom)">${LETTERS}</g>`
    : `<g fill="none" stroke="${top}" stroke-width="${STROKE}" stroke-linecap="round">${LETTERS}${I_DOT(top)}</g>`;
  const rib = showRibbon
    ? `<path d="${wave(20, ribbonY, 14, 25, amp)}" fill="none" stroke="${ribbon}" stroke-width="${ribbonWidth}" stroke-linecap="round"/>`
    : '';
  const beads = showBeads
    ? BEADS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${bead}"/>`).join('')
    : '';
  return svg(width, height, title, `<defs>${clips}</defs>${extra}${letters}${rib}${beads}`);
}

function symbol({ top, bottom, ribbon, bead, size = 240, beads = true }) {
  const w = beads ? 240 : 200;
  const body =
    `<defs><clipPath id="s-top"><rect width="${w}" height="93"/></clipPath>` +
    `<clipPath id="s-bottom"><rect y="107" width="${w}" height="100"/></clipPath></defs>` +
    `<circle cx="110" cy="100" r="64" fill="${top}" clip-path="url(#s-top)"/>` +
    `<circle cx="110" cy="100" r="64" fill="${bottom}" clip-path="url(#s-bottom)"/>` +
    `<path d="${wave(30, 100, 6, 24, 6)}" fill="none" stroke="${ribbon}" stroke-width="6" stroke-linecap="round"/>` +
    (beads
      ? [
          [192, 100],
          [210, 92],
          [222, 77],
        ]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${bead}"/>`)
          .join('')
      : '');
  return svg(w, 200, 'ribo symbol', body, size);
}

function appIcon() {
  const c = COLORS;
  const body =
    `<defs><clipPath id="a-top"><rect width="512" height="243"/></clipPath>` +
    `<clipPath id="a-bottom"><rect y="269" width="512" height="243"/></clipPath></defs>` +
    `<rect width="512" height="512" rx="112" fill="${c.ink}"/>` +
    `<circle cx="236" cy="256" r="150" fill="${c.haze}" clip-path="url(#a-top)"/>` +
    `<circle cx="236" cy="256" r="150" fill="${c.lilac}" clip-path="url(#a-bottom)"/>` +
    `<path d="${wave(62, 256, 6, 54, 12)}" fill="none" stroke="${c.amber}" stroke-width="12" stroke-linecap="round"/>` +
    [
      [418, 256],
      [452, 236],
      [472, 204],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="${c.coralLight}"/>`)
      .join('');
  return svg(512, 512, 'ribo app icon', body);
}

function favicon() {
  const c = COLORS;
  const body =
    `<defs><clipPath id="f-top"><rect width="32" height="14.5"/></clipPath>` +
    `<clipPath id="f-bottom"><rect y="17.5" width="32" height="15"/></clipPath></defs>` +
    `<circle cx="16" cy="16" r="14" fill="${c.lilac}" clip-path="url(#f-top)"/>` +
    `<circle cx="16" cy="16" r="14" fill="${c.violet}" clip-path="url(#f-bottom)"/>` +
    `<line x1="1" y1="16" x2="31" y2="16" stroke="${c.amber}" stroke-width="2" stroke-linecap="round"/>`;
  return svg(32, 32, 'ribo', body);
}

function svg(w, h, title, body) {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">` +
    `<title>${title}</title>${body}</svg>\n`
  );
}

const c = COLORS;
const onDark = { top: c.haze, bottom: c.lilac, ribbon: c.amber, bead: c.coralLight };

const files = {
  'ribo-logo-primary.svg': wordmark({ top: c.lilac, bottom: c.violet, ribbon: c.amber, bead: c.coral }),
  'ribo-logo-on-dark.svg': wordmark(onDark),
  'ribo-logo-compact.svg': wordmark({
    top: c.lilac,
    bottom: c.violet,
    ribbon: c.amber,
    bead: c.coral,
    showBeads: false,
  }),
  'ribo-logo-mono-ink.svg': wordmark({
    top: c.ink,
    bottom: c.ink,
    ribbon: c.ink,
    bead: c.ink,
    ribbonWidth: 3,
    amp: 4,
  }),
  'ribo-logo-mono-white.svg': wordmark({
    top: c.white,
    bottom: c.white,
    ribbon: c.white,
    bead: c.white,
    ribbonWidth: 3,
    amp: 4,
  }),
  'ribo-logo-reversed.svg': wordmark({
    ...onDark,
    top: c.mist,
    bottom: c.haze,
    extra: `<rect x="-40" y="-30" width="530" height="250" rx="28" fill="${c.ink}"/>`,
  }).replace('viewBox="0 0 450 190" width="450" height="190"', 'viewBox="-40 -30 530 250" width="530" height="250"'),
  'ribo-symbol.svg': symbol({ top: c.lilac, bottom: c.violet, ribbon: c.amber, bead: c.coral }),
  'ribo-symbol-on-dark.svg': symbol(onDark),
  'ribo-app-icon.svg': appIcon(),
  'ribo-favicon.svg': favicon(),
  'misuse/swapped-tones.svg': wordmark({ top: c.violet, bottom: c.lilac, ribbon: c.amber, bead: c.coral }),
  'misuse/no-cut.svg': wordmark({ top: c.lilac, bottom: c.lilac, ribbon: c.amber, bead: c.coral, cut: false, showRibbon: false }),
  'misuse/ribbon-outside.svg': wordmark({ top: c.lilac, bottom: c.violet, ribbon: c.amber, bead: c.coral, ribbonY: 192 }),
  'misuse/off-palette.svg': wordmark({ top: '#2D6A4F', bottom: '#1B4332', ribbon: '#1D4ED8', bead: '#E63946' }),
};

for (const [name, content] of Object.entries(files)) writeFileSync(join(OUT, name), content);

// Mascot: the logo's ribosome as a character. Large subunit (lilac) on top, small subunit
// (violet) below, mRNA (amber) running between them, amino-acid chain (coral) coming out.
const MASCOT_OUT = join(OUT, '..', 'mascot');
mkdirSync(MASCOT_OUT, { recursive: true });

const ink = (d, w = 3) =>
  `<path d="${d}" fill="none" stroke="${c.ink}" stroke-width="${w}" stroke-linecap="round"/>`;
const bead = (x, y, r = 5.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c.coral}"/>`;
const beads = (pts, r) => pts.map(([x, y]) => bead(x, y, r)).join('');
const mascotBody =
  `<path d="${wave(10, 151.5, 9, 20, 5)}" fill="none" stroke="${c.amber}" stroke-width="4" stroke-linecap="round"/>` +
  `<ellipse cx="100" cy="112" rx="46" ry="36" fill="${c.lilac}"/>` +
  `<ellipse cx="100" cy="172" rx="36" ry="17" fill="${c.violet}"/>`;
const eyes = (dx, dy) =>
  `<circle cx="84" cy="106" r="8" fill="#FFFFFF"/><circle cx="116" cy="106" r="8" fill="#FFFFFF"/>` +
  `<circle cx="${84 + dx}" cy="${106 + dy}" r="4" fill="${c.ink}"/><circle cx="${116 + dx}" cy="${106 + dy}" r="4" fill="${c.ink}"/>`;

const miniRibosome = (x, chain) =>
  `<ellipse cx="${x}" cy="105" rx="19" ry="15" fill="${c.lilac}"/>` +
  `<ellipse cx="${x}" cy="132" rx="15" ry="7" fill="${c.violet}"/>` +
  `<circle cx="${x - 7}" cy="102" r="3.5" fill="#FFFFFF"/><circle cx="${x + 7}" cy="102" r="3.5" fill="#FFFFFF"/>` +
  `<circle cx="${x - 7}" cy="103" r="1.8" fill="${c.ink}"/><circle cx="${x + 7}" cy="103" r="1.8" fill="${c.ink}"/>` +
  beads(chain, 4);

const bubble = Array.from({ length: 10 }, (_, k) => {
  const a = (k * Math.PI) / 5;
  return [+(152 + 20 * Math.cos(a)).toFixed(1), +(46 + 20 * Math.sin(a)).toFixed(1)];
});

const mascots = {
  'ribo-mascot-reading.svg': [
    'Ribo reading',
    mascotBody + eyes(0, 3) + ink('M90 124q10 8 20 0') +
      beads([[108, 72], [118, 62], [131, 56], [145, 54]]),
  ],
  'ribo-mascot-discovery.svg': [
    'Ribo excited by a discovery',
    mascotBody + eyes(0, -3) + `<path d="M88 121q12 16 24 0Z" fill="${c.ink}"/>` +
      beads([[108, 70], [121, 60], [129, 46], [121, 33], [108, 30], [101, 17]]),
  ],
  'ribo-mascot-mythbusting.svg': [
    'Ribo puzzled by a tangled claim',
    mascotBody + eyes(-3, 0) + ink('M74 92l14 -5') + ink('M88 126q4 -4 8 0t8 0t8 0') +
      `<path d="M108 72c26 -30 -22 -40 -12 -16c8 18 32 -8 14 -26" fill="none" stroke="${c.coral}" stroke-width="2.5" stroke-linecap="round"/>` +
      beads([[108, 72], [96, 56], [121, 50], [110, 30]]) +
      `<text x="146" y="72" font-family="system-ui, sans-serif" font-size="34" font-weight="700" fill="${c.ink}">?</text>`,
  ],
  'ribo-mascot-polysome.svg': [
    'Three Ribo mascots reading the same mRNA',
    `<path d="${wave(10, 122.5, 9, 20, 4)}" fill="none" stroke="${c.amber}" stroke-width="3" stroke-linecap="round"/>` +
      miniRibosome(50, [[54, 84]]) +
      miniRibosome(100, [[104, 84], [111, 76]]) +
      miniRibosome(150, [[154, 84], [161, 76], [170, 71]]),
  ],
  'ribo-mascot-explaining.svg': [
    'Ribo explaining, with its amino-acid chain forming a speech bubble',
    mascotBody + ink('M76 108q8 -8 16 0') + ink('M108 108q8 -8 16 0') + ink('M88 122q12 12 24 0') +
      beads(bubble, 4.5) + bead(134, 68, 4) + bead(124, 76, 3.5),
  ],
};

for (const [name, [title, body]] of Object.entries(mascots)) {
  let out = svg(200, 200, title, body);
  // The polysome is three small ribosomes: crop it so it displays at the same scale as the others.
  if (name === 'ribo-mascot-polysome.svg') {
    out = out.replace('viewBox="0 0 200 200" width="200" height="200"', 'viewBox="20 60 160 85" width="200" height="106"');
  }
  writeFileSync(join(MASCOT_OUT, name), out);
}
console.log(`Wrote ${Object.keys(mascots).length} mascot files to ${MASCOT_OUT}`);

// Contrast of palette colours against white and ink, for the brandbook.
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const f = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return ((hi + 0.05) / (lo + 0.05)).toFixed(2);
};
for (const [name, hex] of Object.entries(c)) {
  console.log(`${name.padEnd(11)} ${hex}  on white ${ratio(hex, '#FFFFFF')}  on ink ${ratio(hex, c.ink)}`);
}
console.log(`Wrote ${Object.keys(files).length} files to ${OUT}`);
