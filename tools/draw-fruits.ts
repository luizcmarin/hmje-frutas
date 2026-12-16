// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Luiz Marin
//
// 과일 열 장을 PNG로 그린다 / draws the ten fruits as PNG (assets/frutas/0.png … 9.png).
//
//   bun tools/draw-fruits.ts [folder]
//
// The drawings are SVG; Chrome paints them on a transparent canvas. Run it only after changing a
// drawing. Nothing to install: only Bun and Chrome.

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

/** Pixels per unit of the box, which is 100 × 140 units. Same as `배율` in main.hmje. */
const SCALE = 4;
/**
 * The PNG has twice the pixels it takes on screen. HmjeUI averages when shrinking and takes the nearest
 * pixel when enlarging, so from 100% to 200% display scale it only shrinks.
 */
const DENSITY = 2;
/** The radii, from the smallest fruit to the largest. Same as `반지름표` in regras.hmje. */
const RADII = [4.2, 6, 7.7, 9.5, 11.8, 14.2, 17, 20, 23.5, 27.5];

const disc = (color: string) => `<circle r="50" fill="${color}"/>`;
const shine = `<ellipse cx="-20" cy="-24" rx="11" ry="7" fill="#fff" opacity="0.45" transform="rotate(-40 -20 -24)"/>`;
const leaf = (color: string) => `<path d="M0 -36 q18 -16 30 0 q-16 10 -30 0 Z" fill="${color}"/>`;
const around = (count: number, mark: string) =>
  Array.from(
    { length: count },
    (_, i) => `<g transform="rotate(${(360 / count) * i})">${mark}</g>`,
  ).join('');

const FRUITS: readonly string[] = [
  // 0 jabuticaba
  `${disc('#2b1533')}<circle cy="-38" r="6" fill="#6d4a78"/>${shine}`,
  // 1 acerola
  `${disc('#d3222a')}<path d="M0 -44 V-30 M0 -37 L-14 -40 M0 -37 L14 -40" stroke="#3f7a2a" stroke-width="6"/>${shine}`,
  // 2 lime
  `${disc('#5da130')}<circle r="41" fill="#e4f2b0"/>${around(8, `<path d="M0 -5 L-12 -34 Q0 -40 12 -34 Z" fill="#a9d15a"/>`)}`,
  // 3 passion fruit
  `${disc('#f2c230')}<circle r="38" fill="#fff3c9"/><circle r="31" fill="#f09a1a"/>${around(7, `<ellipse cy="-19" rx="4.5" ry="7" fill="#33261a"/>`)}<ellipse rx="4.5" ry="7" fill="#33261a"/>`,
  // 4 orange
  `${disc('#f5821f')}${around(9, `<circle cy="-32" r="2.2" fill="#c95f0c"/>`)}${around(5, `<circle cy="-15" r="2.2" fill="#c95f0c"/>`)}${leaf('#3f8a34')}${shine}`,
  // 5 guava
  `${disc('#8fbf4d')}<circle r="43" fill="#f7a6a4"/><circle r="27" fill="#ec6f78"/>${around(9, `<circle cy="-20" r="3" fill="#fbe6b8"/>`)}${around(4, `<circle cy="-8" r="3" fill="#fbe6b8"/>`)}`,
  // 6 dragon fruit
  `${disc('#d81b78')}<circle r="39" fill="#fff"/>${around(8, `<path d="M-9 -47 L0 -33 L9 -47 Z" fill="#8cc63f"/>`)}${around(11, `<circle cy="-25" r="2" fill="#222"/>`)}${around(6, `<circle cy="-13" r="2" fill="#222"/>`)}<circle r="2" fill="#222"/>`,
  // 7 coconut
  `${disc('#6b4326')}${around(16, `<path d="M0 -47 L3 -36" stroke="#8f6238" stroke-width="2.5"/>`)}<circle cx="-11" cy="-8" r="5.5" fill="#2f1b0d"/><circle cx="11" cy="-8" r="5.5" fill="#2f1b0d"/><circle cy="11" r="5.5" fill="#2f1b0d"/>`,
  // 8 melon
  `${disc('#f6e27a')}<path d="M0 -50 V50 M-20 -46 Q-42 0 -20 46 M20 -46 Q42 0 20 46" stroke="#d2b53c" stroke-width="3" fill="none"/><path d="M0 -50 V-38" stroke="#5f7d2c" stroke-width="8"/>${shine}`,
  // 9 watermelon
  `${disc('#2f7d32')}<circle r="44" fill="#e8f5d0"/><circle r="40" fill="#e83e4c"/>${around(10, `<ellipse cy="-28" rx="2.4" ry="4.2" fill="#2a1414"/>`)}${around(5, `<ellipse cy="-13" rx="2.4" ry="4.2" fill="#2a1414"/>`)}`,
];

const chrome = [
  process.env.CHROME ?? '',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((path) => path !== '' && existsSync(path));
if (!chrome) throw new Error('Chrome not found: set CHROME');

const folder = resolve(process.argv[2] ?? join(import.meta.dir, '..', 'assets', 'frutas'));
mkdirSync(folder, { recursive: true });

const drawings = FRUITS.map((shape, kind) => {
  const side = Math.round(2 * (RADII[kind] ?? 0) * SCALE) * DENSITY;
  return {
    side,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${side}" height="${side}" viewBox="-50 -50 100 100">${shape}</svg>`,
  };
});
// The page leaves the PNGs, as text, in the document that --dump-dom prints.
const page = `<pre></pre><script type="module">
  const result = [];
  for (const { side, svg } of ${JSON.stringify(drawings).replaceAll('</', '<\\/')}) {
    const image = new Image();
    image.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
    await image.decode();
    const canvas = Object.assign(document.createElement('canvas'), { width: side, height: side });
    canvas.getContext('2d').drawImage(image, 0, 0);
    result.push(canvas.toDataURL('image/png').split(',')[1]);
  }
  document.querySelector('pre').textContent = result.join(' ');
</script>`;
const run = Bun.spawnSync([
  chrome,
  '--headless',
  '--disable-gpu',
  '--virtual-time-budget=10000',
  '--dump-dom',
  `data:text/html;base64,${Buffer.from(page).toString('base64')}`,
]);
const images = /<pre>([^<]+)<\/pre>/.exec(run.stdout.toString())?.[1]?.split(' ') ?? [];
if (images.length !== FRUITS.length) throw new Error(`Chrome drew ${images.length} fruits`);
for (const [kind, image] of images.entries()) {
  writeFileSync(join(folder, `${kind}.png`), Buffer.from(image, 'base64'));
  console.log(`${kind}.png  ${drawings[kind]?.side} px`);
}
