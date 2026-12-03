// The project's images, from one source: the favicon set (the Index's mark) and screenshots of the real interface.
// Run after a static build, and after content or interface changes, each release:
//   npm run build:static && npx tsx scripts/brand.ts
// Writes public/favicon.svg, public/apple-touch-icon.png, public/social-preview.png (the site's link preview),
// and docs/media/banner-light.png, banner-dark.png, social-preview.png (README and GitHub's social card).
// The screenshots are the Index exactly as the website serves it (scripts/serve-static.mjs), with one entry pinned.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import puppeteer, { type Page } from 'puppeteer-core';

/** Pinned in the shots: a standard entry whose connections sit in the rows that fit on screen. */
const PINNED = 'personal-data';
const PORT = 4300 + Math.floor(Math.random() * 90);
const MEDIA = path.resolve('docs/media');
const PUBLIC = path.resolve('public');

/**
 * The mark: a 3 by 3 block of the Index's entry squares, shaded by authority (standard, established, emerging),
 * with one entry pinned in white. A solid tile keeps it legible at 16 pixels on light and dark tab bars.
 */
const SHADES = { s: '#4b5864', e: '#7d8e9b', p: '#ffffff' } as const;
const GRID: ReadonlyArray<ReadonlyArray<keyof typeof SHADES>> = [
  ['e', 's', 's'],
  ['s', 'p', 'e'],
  ['s', 's', 's'],
];
function mark({ radius = 7, adaptive = true } = {}) {
  const cells = GRID.flatMap((row, y) => row.map((c, x) => `<rect x="${6 + x * 7}" y="${6 + y * 7}" width="6" height="6" rx="1.2" fill="${SHADES[c]}"/>`)).join('');
  // Dark tab bars are near the tile's own colour, so the tile lifts a step there.
  const style = adaptive ? '<style>.tile{fill:#11171c}@media (prefers-color-scheme:dark){.tile{fill:#2d3740}}</style>' : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${style}<rect class="tile" width="32" height="32" rx="${radius}" fill="#11171c"/>${cells}</svg>\n`;
}

const BROWSERS = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean) as string[];
const executablePath = BROWSERS.find((p) => fs.existsSync(p));
if (!executablePath) throw new Error('No Chrome/Edge found; set CHROME_PATH');
if (!fs.existsSync('dist/api/model.json')) throw new Error('Run `npm run build:static` first: the shots are of the built website.');

fs.mkdirSync(MEDIA, { recursive: true });
fs.mkdirSync(PUBLIC, { recursive: true });
fs.writeFileSync(path.join(PUBLIC, 'favicon.svg'), mark());

const server = spawn(process.execPath, ['scripts/serve-static.mjs'], { env: { ...process.env, PORT: String(PORT) }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise<void>((resolve, reject) => {
  server.stdout!.on('data', (d) => String(d).includes('running at') && resolve());
  server.on('exit', (c) => reject(new Error(`static server exited ${c}`)));
});

const browser = await puppeteer.launch({ executablePath, headless: true });
try {
  const tab = await browser.newPage();

  // The touch icon is full bleed: the platform rounds the corners itself.
  const icon = path.join(PUBLIC, '.icon.svg');
  fs.writeFileSync(icon, mark({ radius: 0, adaptive: false }));
  await tab.setViewport({ width: 180, height: 180, deviceScaleFactor: 1 });
  await tab.goto(pathToFileURL(icon).href);
  await tab.evaluate(() => {
    document.documentElement.style.cssText = 'width:180px;height:180px';
  });
  await tab.screenshot({ path: path.join(PUBLIC, 'apple-touch-icon.png'), clip: { x: 0, y: 0, width: 180, height: 180 } });
  fs.rmSync(icon);

  const shoot = async (page: Page, theme: 'light' | 'dark', width: number, height: number, scale: number, out: string[]) => {
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }]);
    await page.setViewport({ width, height, deviceScaleFactor: scale });
    await page.goto(`http://127.0.0.1:${PORT}/index?node=e:${PINNED}`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.rf-chip.pinned');
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    await page.mouse.move(width - 2, height - 2);
    await page.evaluate(() => document.fonts.ready);
    for (const file of out) await page.screenshot({ path: file });
    console.log(`${out.map((f) => path.relative('.', f)).join(', ')}: ${(fs.statSync(out[0]!).size / 1024).toFixed(0)} KB`);
  };
  await shoot(tab, 'light', 1600, 800, 2, [path.join(MEDIA, 'banner-light.png')]);
  await shoot(tab, 'dark', 1600, 800, 2, [path.join(MEDIA, 'banner-dark.png')]);
  await shoot(tab, 'light', 1280, 640, 1, [path.join(MEDIA, 'social-preview.png'), path.join(PUBLIC, 'social-preview.png')]);
} finally {
  await browser.close();
  server.kill();
}
