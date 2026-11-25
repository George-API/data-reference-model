// End-to-end journey check against a production build, using a throwaway database.
// Usage: npm run build && node scripts/e2e.mjs [screenshotDir]
// Drives a locally installed Chrome or Edge (no browser download).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const PORT = Number(process.env.E2E_PORT ?? 4399); // override to run two suites side by side
const BASE = `http://127.0.0.1:${PORT}`;
// Journeys run on the placeholder content (server/content/): two entries, one link, one path, both entries in GV.SM of the
// frozen hierarchy (ten domains, so only the governance domain holds entries until Phase 5).
const C = { id: 'placeholder-concept', title: 'Placeholder Concept' };
const T = { id: 'placeholder-technique', title: 'Placeholder Technique' };
const outDir = process.argv[2] ? path.resolve(process.argv[2]) : null;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'drm-e2e-'));
const BROWSERS = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const executablePath = BROWSERS.find((p) => fs.existsSync(p));
if (!executablePath) throw new Error('No Chrome/Edge found; set CHROME_PATH');
if (outDir) fs.mkdirSync(outDir, { recursive: true });

const server = spawn('npx tsx server/main.ts', {
  shell: true,
  env: { ...process.env, PORT: String(PORT), DRM_DB: path.join(tmp, 'drm.db') },
  stdio: ['ignore', 'pipe', 'inherit'],
});
await new Promise((resolve, reject) => {
  server.stdout.on('data', (d) => String(d).includes('running at') && resolve());
  server.on('exit', (c) => reject(new Error(`server exited ${c}`)));
  setTimeout(() => reject(new Error('server start timeout')), 30000);
});

const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));
page.on('response', (r) => r.status() >= 400 && errors.push(`HTTP ${r.status()} ${r.request().method()} ${new URL(r.url()).pathname}`));

let step = 0;
const results = [];
async function check(name, fn) {
  step++;
  try {
    await fn();
    results.push(`  ✓ ${name}`);
  } catch (e) {
    results.push(`  ✗ ${name}: ${e.message}`);
    if (outDir) await page.screenshot({ path: path.join(outDir, `fail-${step}.png`) });
  }
}
const shot = async (name) => outDir && page.screenshot({ path: path.join(outDir, `${name}.png`) });
const text = (sel) => page.$eval(sel, (el) => el.textContent.trim());
const url = () => new URL(page.url());
const assert = (cond, msg) => {
  if (!cond) throw new Error(msg);
};
const waitText = (sel, t) => page.waitForFunction((s, t) => document.querySelector(s)?.textContent.includes(t), { timeout: 5000 }, sel, t);
const clickText = async (sel, t) => {
  const handle = await page.waitForFunction(
    (s, t) => [...document.querySelectorAll(s)].find((el) => el.textContent.trim().includes(t)),
    { timeout: 5000 },
    sel,
    t,
  );
  await handle.asElement().click();
};

try {
  await page.setViewport({ width: 1440, height: 900 });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);

  await check('library loads with starter content', async () => {
    await page.goto(BASE, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-row]');
    const rows = await page.$$('[data-row]');
    assert(rows.length >= 2, `only ${rows.length} rows`);
    await shot('01-library');
  });

  await check('library search ranks exact title first, with match context', async () => {
    await page.click('#global-search');
    await page.keyboard.type('placeholder concept');
    // Wait for the search to land: the expected first row may already be first before it does.
    await page.waitForFunction(() => new URL(location.href).searchParams.get('q') === 'placeholder concept', { timeout: 5000 });
    await waitText('[data-row] .lt-title', C.title);
    assert((await text('[data-row] .lt-title')).startsWith(C.title), `first result is not ${C.title}`);
    assert(url().searchParams.get('q') === 'placeholder concept', 'query not in URL');
  });

  await check('Enter from search opens the inspector on the first result', async () => {
    await page.keyboard.press('Enter');
    await waitText('.inspector .card-title', C.title);
    assert(url().searchParams.get('sel') === C.id, 'selection not in URL');
    await shot('02-inspector');
  });

  await check('following a connection keeps search context', async () => {
    await clickText('.inspector [role="tab"]', 'Connections');
    await clickText('.inspector .rel-title', T.title);
    await waitText('.inspector .card-title', T.title);
    assert(url().searchParams.get('q') === 'placeholder concept', 'lost query');
    assert(await page.$eval('#global-search', (el) => el.value) === 'placeholder concept', 'search box cleared');
    // Connections read from the viewed entry's side: the technique requires the concept.
    const typed = await page.$$eval('.inspector .rel-label', (els) => els.some((e) => e.textContent.includes('Requires')));
    assert(typed, 'typed connection label not rendered');
  });

  await check('focus view and back restore the library state', async () => {
    await clickText('.inspector button', 'Focus view');
    await page.waitForFunction(() => location.pathname === '/asset/placeholder-technique');
    await waitText('h1.card-title', T.title);
    await shot('03-focus');
    await clickText('.page-bar button', 'Back');
    await page.waitForFunction(() => location.pathname === '/');
    assert(url().searchParams.get('sel') === T.id && url().searchParams.get('q') === 'placeholder concept', `state lost: ${page.url()}`);
    await waitText('.inspector .card-title', T.title);
  });

  await check('Escape closes the inspector', async () => {
    await page.click('#results-heading');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('.inspector'));
  });

  await check('each entry shows its code, location, and details', async () => {
    await page.goto(`${BASE}/?sel=${T.id}`, { waitUntil: 'networkidle0' });
    await waitText('.inspector .id-chip .id', 'ENT-');
    await waitText('.inspector .crumbs', 'Data governance and strategy');
    await clickText('.inspector [role="tab"]', 'Details');
    await waitText('.inspector .kv', 'Primary domain');
    // The facets of the model's entry shape (docs/MODEL.md §3).
    await waitText('.inspector .kv', 'Lifecycle');
    await waitText('.inspector .kv', 'Authority');
    await shot('12-details');
  });

  await check('connection map draws every link and re-centres on click', async () => {
    await clickText('.inspector [role="tab"]', 'Connections');
    await clickText('.inspector .seg button', 'Map');
    // The side panel is narrow, so the map renders as an indented tree.
    await page.waitForSelector('.inspector .map.narrow .map-node');
    await new Promise((r) => setTimeout(r, 250));
    await shot('13-map-panel');
    await clickText('.inspector .map-node', C.title);
    await waitText('.inspector .map-center .name', C.title);
    assert(url().searchParams.get('sel') === C.id, 'map click did not select the entry');
    // The focus view is wide enough for the lineage layout, with one drawn edge per connection.
    await page.goto(`${BASE}/asset/${C.id}`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => {
      // One curve per column node, plus a stem and bracket for the related group.
      const map = document.querySelector('.map:not(.narrow)');
      if (!map) return false;
      const columnNodes = map.querySelectorAll('.map-col .map-node').length;
      const related = map.querySelectorAll('.map-related .map-node').length > 0 ? 2 : 0;
      return columnNodes > 0 && map.querySelectorAll('svg path').length === columnNodes + related;
    });
    await new Promise((r) => setTimeout(r, 250));
    await shot('13-map-focus');
    await clickText('.seg button', 'List');
    await clickText('[role="tab"]', 'Overview');
    await page.goto(`${BASE}/?sel=${C.id}`, { waitUntil: 'networkidle0' });
  });

  await check('the library table groups entries by lifecycle stage as labels, with no fold toggles', async () => {
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.lt-l1');
    const shape = await page.$$eval('.lt-l1', (d) => [d.length, document.querySelectorAll('.lt-l2').length, document.querySelectorAll('[data-row]').length]);
    assert(shape.join('/') === '2/0/2', `expected 2 stages / no second level / 2 rows, got ${shape.join('/')}`);
    // Stages read in life order: the technique plans, the concept cuts across.
    const groups = await page.$$eval('.lt-l1 .lt-group-name', (n) => n.map((x) => x.textContent).join('|'));
    assert(groups === 'Plan and design|Cross-cutting', `expected stages in life order, got ${groups}`);
    const rowH = await page.$eval('[data-row]', (r) => r.getBoundingClientRect().height);
    assert(rowH <= 34, `rows should be compact, got ${rowH}px`);
    assert(!(await page.$('.lt-group button, .lt-fold')), 'groups are labels: no fold toggles');
    assert(!(await page.$('.page-head .seg')), 'one view: no Hierarchy / Flat / Minimal switch');
    assert(!(await page.$('.lt-head')) && !(await page.$('[data-row] .lt-type')), 'no column header and no Type column: reference, name, definition');
    assert(!(await page.$('.page-head .fbar')), 'one view: no domain filter row');
    assert((await page.$$('input[type="search"]')).length === 1, 'the Library search is the only search bar');
    await clickText('[data-row]', T.title);
    await waitText('.inspector .card-title', T.title);
    await shot('14-library');
    assert(!(await page.$('.view-switch')), 'no Table / Explorer toggle');
  });

  await check('table sorts by code', async () => {
    await page.goto(`${BASE}/?sort=id`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-row]');
    const ids = await page.$$eval('[data-row] .chip-id', (n) => n.map((x) => x.textContent));
    assert(ids.length >= 2 && ids.every((x, i) => i === 0 || ids[i - 1] <= x), 'rows not sorted by code');
  });

  await check('about shows the information and data models and drills into domain links', async () => {
    await page.goto(`${BASE}/model?view=guide`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => location.pathname === '/help');
    await waitText('.kinds', 'Techniques');
    await waitText('.anatomy-example', C.title);
    await page.goto(`${BASE}/model?view=data`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => location.pathname === '/about' && new URL(location.href).searchParams.get('view') === 'data');
    await waitText('.dm-entry .dm-rows', 'rows');
    await page.waitForFunction(() => document.querySelectorAll('.dm-lines path').length === 5);
    await clickText('.dm-entity', 'Connection');
    await waitText('.dm-inspector h2', 'Connection');
    await waitText('.dm-samples', 'REL-');
    await shot('31-data-model');
    await page.goto(`${BASE}/about?view=information`, { waitUntil: 'networkidle0' });
    const cells = await page.$$('.matrix .heat:not(.zero)');
    assert(cells.length >= 1, 'matrix has no cells');
    await page.click('.matrix button.heat:not(.zero)');
    await page.waitForSelector('.drill h3');
    const links = await page.$$('.drill-list li');
    assert(links.length > 0, 'drill-down empty');
    await shot('15-model');
  });

  await check('explorer draws the graph, finds an entry, and narrows to its neighbourhood', async () => {
    await page.goto(`${BASE}/explore`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => document.querySelectorAll('.ex-node').length >= 2);
    const all = await page.$$eval('.ex-node', (n) => n.length);
    // Entries sit in one labelled, colour-coded region per domain; a region label narrows to that domain.
    const regions = await page.$$eval('.ex-region', (n) => n.length);
    assert(regions === 1, `expected 1 domain region, got ${regions}`);
    await clickText('.ex-region-label', 'Data governance and strategy');
    await page.waitForFunction(() => new URL(location.href).searchParams.get('lens') === 'governance');
    await clickText('.ex-region-label', 'Data governance and strategy');
    await page.waitForFunction(() => !new URL(location.href).searchParams.get('lens'));
    assert(!(await page.$('#ex-search')) && !(await page.$('.ex-toolbar .fbar')) && !(await page.$('.ex-toolbar .toggle')), 'no explorer search, filters, or toggles');
    await page.goto(`${BASE}/explore?focus=${T.id}`, { waitUntil: 'networkidle0' });
    await waitText('.ex-panel-title', T.title);
    await clickText('.ex-panel .seg button', '1 hop');
    // The placeholders are one linked pair, so 1 hop keeps both; real content (Phase 5) restores the strict "fewer than all" check.
    await page.waitForFunction((all) => document.querySelectorAll('.ex-node').length <= all && document.querySelectorAll('.ex-node').length > 1, {}, all);
    await shot('16-explorer-focus');
    await clickText('.ex-panel .ex-neighbours button', C.title);
    await waitText('.ex-panel-title', C.title);
  });

  await check('explorer is the entries network only, with a region lens and one global tooltip', async () => {
    await page.goto(`${BASE}/explore`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.ex-node');
    assert(!(await page.$('.ex-toolbar .seg')), 'no Explorer view switch');
    await page.goto(`${BASE}/explore?mode=domains`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.ex-node');
    assert(!(await page.$('.sb-module')), 'old board views fall back to the network');
    await page.goto(`${BASE}/explore?lens=governance`, { waitUntil: 'networkidle0' });
    await waitText('.ex-lens', 'Data governance and strategy');
    // The lifecycle facet lights the entries that act at one stage, wherever they live, and dims the rest.
    await page.goto(`${BASE}/explore?stage=plan`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.ex-node');
    const lit = await page.$$eval('.ex-node', (n) => [n.filter((x) => !x.classList.contains('dim')).length, n.filter((x) => x.classList.contains('dim')).length]);
    assert(lit.join('/') === '1/1', `expected the planning entry lit and the other dimmed, got ${lit.join('/')}`);
    await shot('18-explorer-lens');
    // Native tooltips are replaced by one site tooltip.
    await page.goto(`${BASE}/reference`, { waitUntil: 'networkidle0' });
    const spot = await page.evaluate(() => {
      const el = [...document.querySelectorAll('[title]')].find((e) => { const r = e.getBoundingClientRect(); return r.width > 4 && r.top > 60 && r.bottom < innerHeight; });
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
    assert(spot, 'a titled element is on screen');
    await page.mouse.move(spot.x, spot.y);
    await page.waitForSelector('.tip[role="tooltip"]', { timeout: 3000 });
    assert((await page.$$('.tip')).length === 1, 'one tooltip at a time');
  });

  await check('reference files every entry as an icon by sub-domain and kind, with a card on hover', async () => {
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' });
    await page.click('.hdr-nav a[href="/reference"]');
    await page.waitForFunction(() => location.pathname === '/reference');
    await waitText('.page-head h1', 'Reference');
    await page.waitForSelector('.rf-chip');
    const chips = await page.$$eval('.rf-chip', (n) => n.length);
    assert(chips === 2, `expected every entry as one icon, got ${chips}`);
    // Rows are the field tree; columns are the lifecycle stages, in life order (kind is a tag, not a column).
    const stages = await page.$$eval('.rf-head b', (h) => h.map((x) => x.textContent).join('|'));
    assert(stages === 'Plan and design|Create and acquire|Store|Prepare and transform|Use|Retain and retire|Cross-cutting', `expected the lifecycle stages, got ${stages}`);
    // Every column header sits on one row: the grid follows the number of stages.
    const tops = await page.$$eval('.rf-head', (h) => [...new Set(h.map((x) => Math.round(x.getBoundingClientRect().top)))].length);
    assert(tops === 1, `expected the column headers on one row, got ${tops} rows`);
    await waitText('.fw-detail h2', 'entries, one screen');
    // Pointing reads the entry and lights its connections; selecting pins it in the URL.
    await page.hover('.rf-chip[aria-label*="Placeholder Concept"]');
    await waitText('.fw-detail h2', C.title);
    // Entry references are issued in Phase 5, so until then cards show the record code.
    await waitText('.rf-card', 'ENT-');
    await waitText('.rf-card b', C.title);
    assert((await page.$$eval('.rf-chip.lit', (n) => n.length)) > 0, 'expected connected entries lit');
    await shot('37d-reference');
    // The longest definition shows in full, and the card stays on screen, at the top of the table and lower down.
    const longest = await page.evaluate(async () => {
      const { entries } = await (await fetch('/api/model')).json();
      return entries.reduce((a, b) => (b.definition.length > a.definition.length ? b : a));
    });
    // ('start' would park the icon under the sticky column headers.)
    for (const block of ['center', 'end']) {
      await page.mouse.move(2, 2);
      const chip = await page.$(`.rf-chip[aria-label$="${longest.title}"]`);
      await chip.evaluate((el, b) => el.scrollIntoView({ block: b }), block);
      // Scrolling hides the card on purpose; let the scroll events land before pointing.
      await new Promise((r) => setTimeout(r, 200));
      await chip.hover();
      await page.waitForFunction((t) => document.querySelector('.rf-card b')?.textContent === t, {}, longest.title);
      const fit = await page.$eval('.rf-card', (card) => {
        const r = card.getBoundingClientRect();
        return { text: card.querySelector('.rf-card-text').textContent, inside: r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= innerWidth };
      });
      assert(fit.text === longest.definition, `expected the full definition in the card, got "${fit.text}"`);
      assert(fit.inside, 'expected the card fully on screen');
    }
    await page.hover('.rf-chip[aria-label*="Placeholder Concept"]');
    await page.click('.rf-chip[aria-label*="Placeholder Concept"]');
    await page.waitForFunction(() => new URL(location.href).searchParams.get('node') === 'e:placeholder-concept');
    await page.mouse.move(2, 2);
    await page.waitForFunction(() => !document.querySelector('.rf-card'));
    await waitText('.fw-detail h2', C.title);
    await waitText('.rf-cite', `Data Reference Model 1.0, ${C.id}: ${C.title}.`);
    await page.click('.rf-links button');
    await page.waitForFunction(() => new URL(location.href).searchParams.get('node') !== 'e:placeholder-concept');
  });

  await check('archived pages (Catalogue, Discover, Experimental) redirect, and the header no longer offers them', async () => {
    const cases = [
      ['/catalogue', '/reference', null],
      ['/catalogue?node=e:placeholder-concept', '/reference', 'e:placeholder-concept'],
      ['/framework?as=rings', '/reference', null],
      ['/experimental?view=rings&node=e:placeholder-technique', '/reference', 'e:placeholder-technique'],
      ['/discover', '/', null],
    ];
    for (const [from, to, node] of cases) {
      await page.goto(`${BASE}${from}`, { waitUntil: 'networkidle0' });
      await page.waitForFunction((to, node) => location.pathname === to && new URL(location.href).searchParams.get('node') === node, {}, to, node);
    }
    const links = await page.$$eval('.hdr a', (a) => a.map((x) => x.getAttribute('href')));
    assert(!links.some((h) => ['/catalogue', '/discover', '/experimental'].includes(h)), `no archived page in the header, got ${links.join(' ')}`);
  });

  await check('learning path teaches step by step', async () => {
    await page.goto(`${BASE}/paths`, { waitUntil: 'networkidle0' });
    await clickText('.path-card', 'Placeholder path');
    await waitText('.step-heading', C.title);
    await waitText('.step-why', 'foundation');
    assert(!(await page.$('.step-understanding')), 'paths no longer track understanding');
    await clickText('.step-nav button', 'Next step');
    await waitText('.step-heading', T.title);
    await shot('19-path');
  });

  await check('explorer shows a path route', async () => {
    await page.goto(`${BASE}/explore?path=placeholder-path`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.ex-path');
    const steps = await page.$$eval('.ex-step', (n) => n.length);
    assert(steps === 2, `expected 2 numbered steps, got ${steps}`);
    await shot('21-path-route');
  });

  await check('codes identify records and lead straight to them', async () => {
    await page.goto(`${BASE}/?q=ENT-001`, { waitUntil: 'networkidle0' });
    const rows = await page.$$eval('[data-row] .chip-id', (n) => n.map((x) => x.textContent));
    // Until Phase 5 issues entry references a row shows its record code; Phase 5 restores the GV.SM-01 reference check.
    assert(rows.length === 1 && rows[0] === 'ENT-001', `expected one row showing its code, got ${rows}`);
    await page.goto(`${BASE}/?domain=governance`, { waitUntil: 'networkidle0' });
    await waitText('.dt-note', 'Who decides about data');
    await shot('22-environment');
  });

  await check('the information model opens on the knowledge map; old model and experimental links follow it there', async () => {
    await page.goto(`${BASE}/experimental?view=map&part=lifecycle`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => location.pathname === '/about' && new URL(location.href).searchParams.get('part') === 'lifecycle');
    const parts = await page.$$eval('.km-part', (n) => n.length);
    assert(parts === 8, `expected 8 parts, got ${parts}`);
    await waitText('.km-detail h2', 'Lifecycle');
    await clickText('.km-part', 'Paths');
    await waitText('.km-detail h2', 'Paths');
    await page.waitForFunction(() => location.pathname === '/about' && new URL(location.href).searchParams.get('part') === 'paths');
    const views = await page.$$eval('.page-head .seg button', (b) => b.map((x) => x.textContent.trim()).join('|'));
    assert(views === 'Approach|Information model|Data model', `expected the three about tabs, got ${views}`);
    const aux = await page.$$eval('.hdr-aux a', (a) => a.map((x) => `${x.getAttribute('href')}:${Boolean(x.querySelector('svg'))}`).join(' '));
    assert(aux === '/manage:true /about:true /help:true', `expected data, about, and help icons, got ${aux}`);
    await page.goto(`${BASE}/model?part=paths`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => location.pathname === '/about' && new URL(location.href).searchParams.get('view') === 'information' && new URL(location.href).searchParams.get('part') === 'paths');
    assert(!(await page.$('.ar-zone')), 'no architecture map');
    await shot('23-knowledge-map');
  });

  await check('save persists', async () => {
    await page.goto(`${BASE}/?sel=${C.id}`, { waitUntil: 'networkidle0' });
    await clickText('.inspector button', 'Save');
    await waitText('.inspector button[aria-pressed="true"]', 'Saved');
    await page.reload({ waitUntil: 'networkidle0' });
    await waitText('.inspector button[aria-pressed="true"]', 'Saved');
  });

  await check('domain filter narrows results; the library has no view presets, type filters, or new-entry button', async () => {
    await page.goto(`${BASE}/?domain=governance`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-row]');
    const refs = await page.$$eval('[data-row] .chip-id', (n) => n.slice(0, 20).map((x) => x.textContent));
    assert(refs.length > 0 && refs.every((x) => x.startsWith('ENT-')), `expected the domain's entries, got ${refs.slice(0, 3)}`);
    assert(!(await page.$('.dt-presets')), 'no Saved or Recent views');
    assert(!(await page.$('.page-head .fbar')), 'no filter chips');
    assert(!(await page.$('.results a[href^="/new"]')), 'no new-entry button');
    await shot('04-domain-filter');
  });

  await check('empty search offers a useful next action', async () => {
    await page.goto(`${BASE}/?q=zzqx`, { waitUntil: 'networkidle0' });
    await waitText('.empty h2', 'No matches');
  });

  await check('one header bar carries navigation and search; there is no sidebar', async () => {
    await page.goto(`${BASE}/reference`, { waitUntil: 'networkidle0' });
    assert(!(await page.$('.rail')), 'no sidebar');
    const links = await page.$$eval('.hdr-nav a', (a) => a.map((x) => x.textContent.trim()).join('|'));
    assert(links === 'Library|Reference|Explorer|Paths', `expected the primary nav, got ${links}`);
    assert(!/Practice/.test(await page.$eval('.hdr', (h) => h.textContent)), 'no Practice link');
    await waitText('.hdr-nav a[aria-current="page"]', 'Reference');
    assert(!(await page.$('.hdr input[type="search"]')), 'no search in the header; it lives on the Library');
    await shot('05-header');
  });

  await check('the catalogue is authoritative: no edit, add, or delete controls anywhere', async () => {
    await page.goto(`${BASE}/asset/${C.id}`, { waitUntil: 'networkidle0' });
    await waitText('h1.card-title', C.title);
    const head = await page.$$eval('.btn', (b) => b.map((x) => x.textContent.trim()));
    assert(!head.some((t) => /^(Edit|Delete)/.test(t)), `expected no edit or delete buttons, got ${head.join('|')}`);
    await clickText('[role="tab"]', 'Connections');
    await page.waitForSelector('.related .rel-title');
    const conn = await page.$$eval('.block-head button', (b) => b.map((x) => x.textContent.trim()).join('|'));
    assert(!/Edit|Add/.test(conn), `expected read-only connections, got ${conn}`);
    for (const path of ['/new', `/asset/${C.id}/edit`]) {
      await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle0' });
      await waitText('.empty h2', 'Page not found');
    }
  });

  await check('manage: integrity check passes', async () => {
    await page.goto(`${BASE}/manage`, { waitUntil: 'networkidle0' });
    await clickText('button', 'Run check');
    await waitText('.integrity', 'All checks passed');
    await shot('07-manage');
  });

  await check('narrow screen: inspector becomes an accessible overlay', async () => {
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.goto(BASE, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-row]');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    assert(!overflow, 'horizontal overflow on mobile');
    await shot('08-mobile-library');
    await page.click('[data-row]');
    await page.waitForSelector('.inspector[role="dialog"][aria-modal="true"]');
    await new Promise((r) => setTimeout(r, 400)); // let the entrance transition finish
    await shot('09-mobile-inspector');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('.inspector'));
    await page.click('.hdr-menu');
    await page.waitForSelector('.hdr-panel.open .hdr-nav a');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('.hdr-panel.open'));
    await page.click('.hdr-menu');
    await page.waitForSelector('.hdr-panel.open');
    await shot('10-mobile-nav');
  });

  await check('dark mode renders', async () => {
    await page.setViewport({ width: 1440, height: 900 });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
    await page.goto(`${BASE}/?sel=${T.id}`, { waitUntil: 'networkidle0' });
    await waitText('.inspector .card-title', T.title);
    await shot('11-dark');
  });

  await check('about opens on the approach: the ratio and its six rules', async () => {
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${BASE}/approach`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => location.pathname === '/about' && !location.search);
    await waitText('.ap-formula', 'useful understanding delivered');
    assert((await page.$$('.ap-rule')).length === 6, 'six rules');
    await waitText('.page-head .seg button[aria-pressed="true"]', 'Approach');
    assert(await page.$('.hdr-aux a[href="/about"][aria-current="page"]'), 'the about icon marks the current page');
    await shot('40-approach');
  });

  await check('no console errors', async () => {
    assert(errors.length === 0, errors.slice(0, 5).join(' | '));
  });
} finally {
  await browser.close();
  // On Windows a shell-spawned server needs its whole process tree stopped.
  if (process.platform === 'win32') spawn('taskkill', ['/pid', String(server.pid), '/T', '/F']);
  else server.kill();
  console.log(results.join('\n'));
  const failed = results.filter((r) => r.includes('✗')).length;
  console.log(failed ? `\n${failed} check(s) failed` : `\nAll ${results.length} checks passed`);
  process.exitCode = failed ? 1 : 0;
  try {
    fs.rmSync(tmp, { recursive: true, force: true });
  } catch {
    /* Windows may hold the WAL file briefly */
  }
}
