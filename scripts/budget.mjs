// Performance budgets, checked after every build (package.json build, build:static). A budget that fails is a
// regression to fix, not a number to raise: raise one only by a deliberate change that records why (ARCHITECTURE.md
// §Performance). Sizes are gzip, which is what readers download.
//
// Budgets leave room for the library to reach 500 entries (measured at 300: first-load JS 151 KB, CSS 18 KB,
// first-visit data 87 KB).
import fs from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const DIST = path.resolve('dist');
const KB = 1024;
const BUDGETS = {
  /** Script the first page needs: the entry and everything the HTML preloads. Lazy views are excluded. */
  firstLoadJs: 175 * KB, // 170 until Release 1.0: one static icon per entry cost about 1 KB more at 500 entries (ARCHITECTURE.md)
  css: 25 * KB,
  /** Largest single lazy file (a view or the layout worker). */
  lazyChunk: 40 * KB,
  /**
   * Public site only: the data every first visit fetches (src/main.tsx prefetch, served by src/lib/staticApi.ts).
   * The full-text index (search.json) must not be part of it: it loads when a reader searches.
   */
  firstVisitData: 160 * KB,
};
const BOOT_DATA = ['meta.json', 'model.json', 'paths.json', 'assets.json'];

const gz = (file) => gzipSync(fs.readFileSync(file)).length;
const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const refs = (re) => [...html.matchAll(re)].map((m) => path.join(DIST, m[1]));
const firstJs = refs(/<(?:script[^>]*src|link[^>]*rel="modulepreload"[^>]*href)="\/([^"]+\.js)"/g);
const css = refs(/<link[^>]*rel="stylesheet"[^>]*href="\/([^"]+\.css)"/g);
const firstSet = new Set(firstJs);
const lazy = fs
  .readdirSync(path.join(DIST, 'assets'))
  .filter((f) => f.endsWith('.js'))
  .map((f) => path.join(DIST, 'assets', f))
  .filter((f) => !firstSet.has(f));

const rows = [];
const sum = (files) => files.reduce((n, f) => n + gz(f), 0);
const check = (name, value, budget, detail = '') => rows.push({ name, value, budget, pass: value <= budget, detail });

if (!firstJs.length) throw new Error('budget: no entry script found in dist/index.html');
check('First-load JS', sum(firstJs), BUDGETS.firstLoadJs, `${firstJs.length} files`);
check('CSS', sum(css), BUDGETS.css);
const biggest = lazy.map((f) => [f, gz(f)]).sort((a, b) => b[1] - a[1])[0];
if (biggest) check('Largest lazy file', biggest[1], BUDGETS.lazyChunk, path.basename(biggest[0]));

const api = path.join(DIST, 'api');
if (fs.existsSync(api)) {
  const missing = BOOT_DATA.filter((f) => !fs.existsSync(path.join(api, f)));
  if (missing.length) throw new Error(`budget: static API lacks ${missing.join(', ')}`);
  check('First-visit data (static site)', sum(BOOT_DATA.map((f) => path.join(api, f))), BUDGETS.firstVisitData, BOOT_DATA.join(' + '));
}

for (const r of rows) {
  console.log(`${r.pass ? 'ok  ' : 'OVER'} ${r.name.padEnd(32)} ${(r.value / KB).toFixed(1).padStart(6)} KB of ${(r.budget / KB).toFixed(0)} KB  ${r.detail}`);
}
const over = rows.filter((r) => !r.pass);
if (over.length) {
  console.error(`Performance budget exceeded: ${over.map((r) => r.name).join(', ')}`);
  process.exit(1);
}
