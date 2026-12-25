// Builds everything GitHub Pages serves: the public website at / and the PWA at /app/.
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { build, createServer } from 'vite';
import { lattice } from './ornament.mjs';
import { renderPage } from './page.mjs';

const OUT = 'dist-site';
process.env.VITE_BASE_PATH = '/tadhkirah/app/';

const vite = await createServer({ configFile: false, appType: 'custom', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, ws: false } });
const { CARDS } = await vite.ssrLoadModule('/src/data/cards.ts');
const { DHIKR_LIST } = await vite.ssrLoadModule('/src/data/dhikr.ts');
const { DIVINE_NAMES, formatSource } = await vite.ssrLoadModule('/src/data/names.ts');
await vite.close();

await rm(OUT, { recursive: true, force: true });
await mkdir(`${OUT}/en`, { recursive: true });
for (const file of ['style.css', 'main.js', 'sw.js', 'img']) await cp(`site/${file}`, `${OUT}/${file}`, { recursive: true });
await cp('public/icon.svg', `${OUT}/icon.svg`);
await writeFile(`${OUT}/lattice.svg`, lattice());

for (const lang of ['bn', 'en']) {
  const names = DIVINE_NAMES.map((n) => [n.arabic, n.transliteration[lang], n.meaning[lang], formatSource(n.source, lang)]);
  const html = renderPage(lang, { cards: CARDS, names, dhikr: DHIKR_LIST.slice(0, 3) });
  // Optional card fields (some hadith have no Arabic) must not print as text
  if (/undefined|\bnull\b|NaN/.test(html)) throw new Error(`The ${lang} page prints a missing value`);
  await writeFile(`${OUT}/${lang === 'bn' ? '' : 'en/'}index.html`, html);
}

await build({ build: { outDir: `${OUT}/app` } });
