// Renders the README banner and the repository's social preview from the real model: every entry is one square,
// in its home domain's row and its sub-domain's order, shaded by authority. Run after content changes, each release:
//   npx tsx scripts/banner.ts
// Writes docs/media/banner-light.png, banner-dark.png (README) and social-preview.png (GitHub social card).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';
import { openDatabase } from '../server/db.ts';
import { ensureSeeded } from '../server/library.ts';
import { starterBundle } from '../server/content/index.ts';
import { getModel } from '../server/catalog.ts';
import { FRAMEWORK, HIERARCHY, MODEL_VERSION, SUBDOMAIN_BY_ID } from '../shared/framework.ts';

const OUT = path.resolve('docs/media');
const FONTS = path.resolve('node_modules/@fontsource');
const CALLOUT = FRAMEWORK.exampleEntry;

const db = openDatabase(':memory:');
ensureSeeded(db, starterBundle);
const model = getModel(db);
db.close();

const rank = (subId: string | null, id: string) => {
  const s = subId ? SUBDOMAIN_BY_ID.get(subId) : undefined;
  return [s ? HIERARCHY.flatMap((d) => d.subdomains).indexOf(s) : 999, s?.entries.findIndex(([e]) => e === id) ?? 99] as const;
};
const rows = HIERARCHY.map((d) => ({
  code: d.code,
  name: d.name,
  entries: model.entries
    .filter((e) => e.domainId === d.id)
    .sort((a, b) => {
      const [as, ae] = rank(a.subdomainId, a.id);
      const [bs, be] = rank(b.subdomainId, b.id);
      return as - bs || ae - be || a.title.localeCompare(b.title);
    }),
}));
const callout = model.entries.find((e) => e.id === CALLOUT)!;
const widest = Math.max(...rows.map((r) => r.entries.length));
const fmt = (n: number) => n.toLocaleString('en-GB');

const THEMES = {
  light: { bg: '#ffffff', text: '#11171c', text2: '#3f4f5c', text3: '#5f7281', border: '#e3e7eb', standard: '#11171c', established: '#7d8e9b', emerging: '#d3dae0' },
  dark: { bg: '#161b20', text: '#e8ecf0', text2: '#c0cdd8', text3: '#92a4b3', border: '#2d3740', standard: '#e8ecf0', established: '#7f909e', emerging: '#3a4652' },
} as const;

function page(theme: keyof typeof THEMES) {
  const t = THEMES[theme];
  const font = (family: string, file: string, weight: number) =>
    `@font-face{font-family:'${family}';font-weight:${weight};src:url('${pathToFileURL(path.join(FONTS, file)).href}') format('woff2')}`;
  const cell = Math.min(13, Math.floor(560 / widest) - 3);
  const matrix = rows
    .map(
      (r) => `<div class="row"><span class="code">${r.code}</span><span class="cells">${r.entries
        .map((e) => `<i class="${e.authority}${e.id === CALLOUT ? ' hit' : ''}"></i>`)
        .join('')}</span></div>`,
    )
    .join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
${font('Plex Sans', 'ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2', 400)}
${font('Plex Sans', 'ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2', 600)}
${font('Plex Sans', 'ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2', 700)}
${font('Plex Mono', 'ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2', 400)}
${font('Plex Mono', 'ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2', 500)}
*{box-sizing:border-box;margin:0}
body{width:1280px;height:640px;background:${t.bg};color:${t.text};font-family:'Plex Sans';display:grid;grid-template-columns:520px 1fr;gap:56px;padding:72px 72px 64px}
.mono{font-family:'Plex Mono';letter-spacing:.08em;text-transform:uppercase}
.kicker{font-size:14px;font-weight:500;color:${t.text3}}
h1{font-size:68px;line-height:1.02;font-weight:700;letter-spacing:-.025em;margin:22px 0 20px}
.lede{font-size:22px;line-height:1.45;color:${t.text2};max-width:470px}
.figs{display:inline-grid;grid-template-columns:repeat(4,auto);gap:0;margin-top:40px;border:1px solid ${t.border};border-radius:6px}
.figs div{padding:14px 20px}.figs div+div{border-left:1px solid ${t.border}}
.figs b{display:block;font-size:30px;font-weight:600;letter-spacing:-.01em}
.figs span{font-size:11px;color:${t.text3}}
.foot{margin-top:28px;font-size:12px;color:${t.text3}}
.right{display:flex;flex-direction:column;justify-content:center;gap:9px;position:relative}
.row{display:flex;align-items:center;gap:14px}
.code{font-family:'Plex Mono';font-size:12px;font-weight:500;color:${t.text3};width:22px}
.cells{display:flex;gap:3px}
i{display:block;width:${cell}px;height:${cell}px;border-radius:2px}
i.standard{background:${t.standard}}i.established{background:${t.established}}i.emerging{background:${t.emerging}}
i.hit{outline:2px solid ${t.text};outline-offset:2px}
.legend{display:flex;gap:18px;margin-top:14px;padding-left:36px;font-size:11px;color:${t.text3}}
.legend span{display:flex;align-items:center;gap:7px}.legend i{width:10px;height:10px}
.card{position:absolute;right:0;bottom:-18px;width:330px;border:1px solid ${t.border};border-radius:6px;background:${t.bg};padding:14px 16px}
.card .mono{font-size:10.5px;color:${t.text3}}
.card b{display:block;font-size:17px;margin:6px 0 4px}
.card p{font-size:12.5px;line-height:1.45;color:${t.text2};display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
</style></head><body>
<div>
  <div class="kicker mono">datareferencemodel.org · v${MODEL_VERSION}</div>
  <h1>The core data concepts.</h1>
  <p class="lede">Defined once, placed once, sourced, connected, and given a permanent identifier.</p>
  <div class="figs">
    <div><b>${fmt(model.counts.domains)}</b><span class="mono">Domains</span></div>
    <div><b>${fmt(model.counts.subdomains)}</b><span class="mono">Sub-domains</span></div>
    <div><b>${fmt(model.counts.entries)}</b><span class="mono">Entries</span></div>
    <div><b>${fmt(model.counts.citations)}</b><span class="mono">Citations</span></div>
  </div>
  <div class="foot mono">Open source · MIT code · CC BY 4.0 content</div>
</div>
<div class="right">
  ${matrix}
  <div class="legend mono"><span><i class="standard"></i>Standard</span><span><i class="established"></i>Established</span><span><i class="emerging"></i>Emerging</span><span>One square, one entry</span></div>
  <div class="card"><div class="mono">${HIERARCHY.find((d) => d.id === callout.domainId)?.name ?? ''} · ${callout.authority}</div><b>${callout.title}</b><p>${callout.definition}</p></div>
</div>
</body></html>`;
}

const BROWSERS = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean) as string[];
const executablePath = BROWSERS.find((p) => fs.existsSync(p));
if (!executablePath) throw new Error('No Chrome/Edge found; set CHROME_PATH');

fs.mkdirSync(OUT, { recursive: true });
const browser = await puppeteer.launch({ executablePath, headless: true });
const tab = await browser.newPage();
for (const [theme, file, scale] of [['light', 'banner-light.png', 2], ['dark', 'banner-dark.png', 2], ['light', 'social-preview.png', 1]] as const) {
  await tab.setViewport({ width: 1280, height: 640, deviceScaleFactor: scale });
  const html = path.join(OUT, `.banner-${theme}.html`);
  fs.writeFileSync(html, page(theme));
  await tab.goto(pathToFileURL(html).href, { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: path.join(OUT, file) });
  fs.rmSync(html);
  console.log(`${file}: ${(fs.statSync(path.join(OUT, file)).size / 1024).toFixed(0)} KB`);
}
await browser.close();
