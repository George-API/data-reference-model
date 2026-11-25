// Layout-shift audit: loads every route cold, then swaps views and tabs, and reports any element the
// browser saw move (the Layout Instability API, the same signal as Core Web Vitals' CLS).
// Usage: npm run build && node scripts/shift.mjs   (exit code 1 if anything moved)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const PORT = Number(process.env.SHIFT_PORT ?? 4397);
const BASE = `http://127.0.0.1:${PORT}`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'drm-shift-'));
const executablePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium']
  .filter(Boolean)
  .find((p) => fs.existsSync(p));
if (!executablePath) throw new Error('No Chrome/Edge found; set CHROME_PATH');

/** Cold loads: every public route and each tabbed view addressable by URL. */
const ROUTES = [
  '/', '/?sort=name', '/?domain=placeholder', '/?sel=placeholder-technique', '/?q=placeholder',
  '/asset/placeholder-technique', '/explore', '/explore?focus=placeholder-technique',
  '/reference', '/reference?node=e:placeholder-concept',
  '/paths', '/paths/placeholder-path', '/about', '/about?view=information', '/about?view=data', '/help', '/manage', '/new',
];
/** In-app swaps: click a control and watch everything that was already on screen. */
const SWAPS = [
  ['/', '.hdr-nav a[href="/reference"]'], ['/reference', '.hdr-nav a[href="/explore"]'], ['/explore', '.hdr-nav a[href="/paths"]'],
  ['/paths', '.hdr-nav a[href="/"]'], ['/', '.hdr-aux a[href="/about"]'],
  ['/', '.page-head .fbar-item:nth-child(3)'],
  ['/about', '.page-head .seg button:nth-child(2)'], ['/about?view=information', '.page-head .seg button:nth-child(3)'], ['/about?view=data', '.page-head .seg button:nth-child(1)'],
];

const observe = () => {
  window.__shifts = [];
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) {
      if (e.hadRecentInput) continue;
      window.__shifts.push({
        value: e.value,
        nodes: (e.sources ?? []).map((s) => {
          const n = s.node;
          if (!n || !n.tagName) return '#text';
          const cls = typeof n.className === 'string' ? n.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
          return `${n.tagName.toLowerCase()}${cls ? `.${cls}` : ''} ${Math.round(s.previousRect.y)}→${Math.round(s.currentRect.y)}y ${Math.round(s.previousRect.x)}→${Math.round(s.currentRect.x)}x`;
        }),
      });
    }
  }).observe({ type: 'layout-shift', buffered: true });
};

const server = spawn('npx tsx server/main.ts', { shell: true, env: { ...process.env, PORT: String(PORT), DRM_DB: path.join(tmp, 'drm.db') }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise((resolve, reject) => {
  server.stdout.on('data', (d) => String(d).includes('running at') && resolve());
  server.on('exit', (c) => reject(new Error(`server exited ${c}`)));
  setTimeout(() => reject(new Error('server start timeout')), 30000);
});
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
const settle = () => new Promise((r) => setTimeout(r, 900));
let failed = 0;
const report = (label, shifts) => {
  const total = shifts.reduce((k, s) => k + s.value, 0);
  if (total > 0) failed++;
  console.log(`${total > 0 ? '✗' : '✓'} ${label}${total > 0 ? `  CLS ${total.toFixed(4)}` : ''}`);
  for (const s of shifts) for (const n of s.nodes) console.log(`    ${s.value.toFixed(4)}  ${n}`);
};
try {
  for (const scheme of ['light', 'dark']) {
    for (const width of [1440, 900]) {
      const page = await browser.newPage();
      await page.setViewport({ width, height: 900 });
      await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: scheme }]);
      await page.evaluateOnNewDocument(observe);
      for (const route of ROUTES) {
        await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle0' });
        await settle();
        report(`load ${route} [${scheme} ${width}]`, await page.evaluate(() => window.__shifts));
      }
      for (const [route, sel] of SWAPS) {
        await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle0' });
        await settle();
        const el = await page.$(sel);
        if (!el || !(await el.isVisible())) continue;
        // Count only what moves after the click; the 500ms after real input is exempt, as for users.
        await page.evaluate(() => (window.__shifts = []));
        await el.click(); // a real click, so the browser exempts the content change it causes (as for users)
        await settle();
        report(`swap ${route} → ${sel} [${scheme} ${width}]`, await page.evaluate(() => window.__shifts));
      }
      await page.close();
    }
  }
} finally {
  await browser.close();
  const done = () => process.exit(failed ? 1 : 0);
  if (process.platform === 'win32') spawn('taskkill', ['/pid', String(server.pid), '/T', '/F']).on('exit', done);
  else {
    server.kill();
    done();
  }
}
