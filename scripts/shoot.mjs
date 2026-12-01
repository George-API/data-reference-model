// Screenshot routes of the built app in light and dark: node scripts/shoot.mjs <outDir> route [route ...]
// Builds nothing; run `npm run build` first. Uses a throwaway database.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const [outArg, ...rawRoutes] = process.argv.slice(2);
// Routes may omit the leading slash (Git Bash rewrites /paths into Windows paths).
const routes = rawRoutes.map((r) => (r.startsWith('/') ? r : `/${r}`));
if (!outArg || !routes.length) throw new Error('usage: node scripts/shoot.mjs <outDir> route [route ...]');
const outDir = path.resolve(outArg);
fs.mkdirSync(outDir, { recursive: true });
const PORT = Number(process.env.SHOOT_PORT ?? 4398);
const BASE = `http://127.0.0.1:${PORT}`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'drm-shoot-'));
const executablePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium']
  .filter(Boolean)
  .find((p) => fs.existsSync(p));
if (!executablePath) throw new Error('No Chrome/Edge found; set CHROME_PATH');

const server = spawn('npx tsx server/main.ts', { shell: true, env: { ...process.env, PORT: String(PORT), DRM_DB: path.join(tmp, 'drm.db') }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise((resolve, reject) => {
  server.stdout.on('data', (d) => String(d).includes('running at') && resolve());
  server.on('exit', (c) => reject(new Error(`server exited ${c}`)));
  setTimeout(() => reject(new Error('server start timeout')), 30000);
});
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  for (const scheme of ['light', 'dark']) {
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: scheme }]);
    for (const route of routes) {
      await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle0' });
      await new Promise((r) => setTimeout(r, 700));
      // SHOOT_SCROLL=900 captures the page part-way down, to check what stays pinned.
      if (process.env.SHOOT_SCROLL) await page.evaluate((y) => window.scrollTo(0, y), Number(process.env.SHOOT_SCROLL)).then(() => new Promise((r) => setTimeout(r, 300)));
      const name = `${route.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home'}-${scheme}.png`;
      // SHOOT_FULL=1 captures the whole scrolling page.
      await page.screenshot({ path: path.join(outDir, name), fullPage: Boolean(process.env.SHOOT_FULL) });
      console.log(path.join(outDir, name));
    }
  }
} catch (e) {
  console.error(e);
  process.exitCode = 1;
} finally {
  await browser.close();
  // Stop the server's whole process tree before exiting, even after a failure.
  const done = () => process.exit(process.exitCode ?? 0);
  if (process.platform === 'win32') spawn('taskkill', ['/pid', String(server.pid), '/T', '/F']).on('exit', done);
  else {
    server.kill();
    done();
  }
}
