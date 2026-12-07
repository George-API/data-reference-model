// End-to-end journey check against a production build, using a throwaway database.
// Usage: npm run build && node scripts/e2e.mjs [screenshotDir]
// Static website: npm run build:static && node scripts/e2e.mjs --static [screenshotDir] (served as vercel.json says, no API server)
// Drives a locally installed Chrome or Edge (no browser download).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const PORT = Number(process.env.E2E_PORT ?? 4399); // override to run two suites side by side
const BASE = `http://127.0.0.1:${PORT}`;
// Journeys run on the real starter content (server/content/). Fixtures: two linked entries whose titles are not part of
// any other title, the entry Help uses as its example (FRAMEWORK.exampleEntry), and the seed path.
// Entry references (DQ.DM-01) are not minted yet: they are issued after independent review, so rows, cards, and
// citations still show the record code or slug. Those checks stay loosened until minting (marked below).
const C = { id: 'data-profiling', title: 'data profiling', domain: 'Data quality' };
const T = { id: 'data-cleansing', title: 'data cleansing' }; // requires C
const EXAMPLE = { title: 'data quality' };
const P = { id: 'data-steward', title: 'Data steward', steps: 12, first: 'data governance', firstWhy: 'Start here', second: 'metadata' }; // a role path (MODEL.md §7)
const STATIC = process.argv.includes('--static');
const outArg = process.argv.slice(2).find((a) => a !== '--static');
const outDir = outArg ? path.resolve(outArg) : null;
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

const server = spawn(STATIC ? 'node scripts/serve-static.mjs' : 'npx tsx server/main.ts', {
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
// The checks read expected values from the API; on the static site the same answers are files (server/static.ts).
if (STATIC)
  await page.evaluateOnNewDocument(() => {
    const real = window.fetch.bind(window);
    window.fetch = (u, ...rest) => real(typeof u === 'string' && (u === '/api/model' || u === '/api/meta') ? `${u}.json` : u, ...rest);
  });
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
    await page.goto(`${BASE}/library`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-row]');
    const rows = await page.$$('[data-row]');
    assert(rows.length >= 2, `only ${rows.length} rows`);
    await shot('01-library');
  });

  await check('library search ranks exact title first, with match context', async () => {
    await page.click('#global-search');
    await page.keyboard.type(C.title);
    // Wait for the search to land: the expected first row may already be first before it does.
    await page.waitForFunction((q) => new URL(location.href).searchParams.get('q') === q, { timeout: 5000 }, C.title);
    await waitText('[data-row] .lt-title', C.title);
    assert((await text('[data-row] .lt-title')) === C.title, `first result is not ${C.title}`);
    assert(url().searchParams.get('q') === C.title, 'query not in URL');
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
    assert(url().searchParams.get('q') === C.title, 'lost query');
    assert(await page.$eval('#global-search', (el) => el.value) === C.title, 'search box cleared');
    // Connections read from the viewed entry's side: T requires C.
    const typed = await page.$$eval('.inspector .rel-label', (els) => els.some((e) => e.textContent.includes('Requires')));
    assert(typed, 'typed connection label not rendered');
  });

  await check('focus view and back restore the library state', async () => {
    await clickText('.inspector button', 'Focus view');
    await page.waitForFunction((id) => location.pathname === `/asset/${id}`, {}, T.id);
    await waitText('h1.card-title', T.title);
    await shot('03-focus');
    await clickText('.page-bar button', 'Back');
    await page.waitForFunction(() => location.pathname === '/library');
    assert(url().searchParams.get('sel') === T.id && url().searchParams.get('q') === C.title, `state lost: ${page.url()}`);
    await waitText('.inspector .card-title', T.title);
  });

  await check('Escape closes the inspector', async () => {
    await page.click('#results-heading');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('.inspector'));
  });

  await check('each entry shows its code, location, and details', async () => {
    await page.goto(`${BASE}/library?sel=${T.id}`, { waitUntil: 'networkidle0' });
    await waitText('.inspector .id-chip .id', 'ENT-');
    await waitText('.inspector .crumbs', C.domain);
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
    await page.goto(`${BASE}/library?sel=${C.id}`, { waitUntil: 'networkidle0' });
  });

  await check('the library table groups entries by domain and sub-domain as labels, with no fold toggles', async () => {
    await page.goto(`${BASE}/library`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.lt-l1');
    // Grouped as /index is: each domain with entries, then each of its sub-domains with entries, in framework order.
    const want = await page.evaluate(async () => {
      const { subdomains, entries } = await (await fetch('/api/model')).json();
      const { domains } = await (await fetch('/api/meta')).json();
      const used = (key, id) => entries.some((e) => e[key] === id);
      return {
        domains: domains.filter((d) => used('domainId', d.id)).map((d) => d.name),
        subs: subdomains.filter((s) => used('subdomainId', s.id)).length,
        rows: entries.length,
      };
    });
    const shape = await page.$$eval('.lt-l1', (d) => [d.length, document.querySelectorAll('.lt-l2').length, document.querySelectorAll('[data-row]').length]);
    assert(shape.join('/') === `${want.domains.length}/${want.subs}/${want.rows}`, `expected ${want.domains.length} domains / ${want.subs} sub-domains / ${want.rows} rows, got ${shape.join('/')}`);
    const groups = await page.$$eval('.lt-l1 .lt-group-name', (n) => n.map((x) => x.textContent));
    assert(groups.join('|') === want.domains.join('|'), `expected domains in framework order, got ${groups.join('|')}`);
    // Within each sub-domain, entries read A to Z: the Library is for finding.
    const unsorted = await page.evaluate(() => {
      const bad = [];
      let prev = null;
      for (const el of document.querySelectorAll('.lt-l1, .lt-l2, [data-row]')) {
        if (el.classList.contains('lt-l1') || el.classList.contains('lt-l2')) { prev = null; continue; }
        const t = el.querySelector('.lt-title')?.textContent ?? '';
        if (prev !== null && prev.localeCompare(t) > 0) bad.push(`${prev} > ${t}`);
        prev = t;
      }
      return bad;
    });
    assert(!unsorted.length, `expected A to Z within groups, got ${unsorted.slice(0, 3).join('; ')}`);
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
    await page.goto(`${BASE}/library?sort=id`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-row]');
    const ids = await page.$$eval('[data-row] .chip-id', (n) => n.map((x) => x.textContent));
    assert(ids.length >= 2 && ids.every((x, i) => i === 0 || ids[i - 1] <= x), 'rows not sorted by code');
  });

  await check('about documents the framework in numbered sections, with live facets and the domain matrix', async () => {
    await page.goto(`${BASE}/model?view=guide`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => location.pathname === '/help');
    await waitText('.ab-main', 'Look up a term');
    await waitText('.ab-main', EXAMPLE.title);
    await page.goto(`${BASE}/about`, { waitUntil: 'networkidle0' });
    const sections = await page.$$eval('.ab-section > h2', (h) => Array.from(h, (x) => x.textContent.replace(/^\d+/, '').trim()).join('|'));
    assert(sections === 'Overview|Principles|Structure|Facets|The entry|Relations|Identifiers|Scope|Governance|Status|Citing and licence', `unexpected sections: ${sections}`);
    const toc = await page.$$eval('.ab-toc a', (a) => a.length);
    assert(toc === 11, `expected 11 contents links, got ${toc}`);
    const facets = await page.$$eval('.ab-facet', (f) => f.length);
    assert(facets === 3, `expected three facets, got ${facets}`);
    assert(!(await page.$('.page-head .seg')), 'about has no tabs');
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
    const model = await page.evaluate(async () => (await (await fetch('/api/model')).json()).entries.map((e) => ({ domainId: e.domainId, lifecycle: e.lifecycle })));
    await page.waitForFunction((n) => document.querySelectorAll('.ex-node').length === n, {}, model.length);
    const all = await page.$$eval('.ex-node', (n) => n.length);
    // Entries sit in one labelled, colour-coded region per domain that holds entries; a region label narrows to that domain.
    const regions = await page.$$eval('.ex-region', (n) => n.length);
    const homes = new Set(model.map((e) => e.domainId)).size;
    assert(regions === homes, `expected ${homes} domain regions, got ${regions}`);
    await clickText('.ex-region-label', 'Governance');
    await page.waitForFunction(() => new URL(location.href).searchParams.get('lens') === 'governance');
    await clickText('.ex-region-label', 'Governance');
    await page.waitForFunction(() => !new URL(location.href).searchParams.get('lens'));
    assert(!(await page.$('#ex-search')) && !(await page.$('.ex-toolbar .fbar')) && !(await page.$('.ex-toolbar .toggle')), 'no explorer search, filters, or toggles');
    await page.goto(`${BASE}/explore?focus=${T.id}`, { waitUntil: 'networkidle0' });
    await waitText('.ex-panel-title', T.title);
    await clickText('.ex-panel .seg button', '1 hop');
    await page.waitForFunction((all) => document.querySelectorAll('.ex-node').length < all && document.querySelectorAll('.ex-node').length > 1, {}, all);
    await shot('16-explorer-focus');
    await clickText('.ex-panel .ex-neighbours button', C.title);
    await waitText('.ex-panel-title', C.title);
  });

  await check('explorer is the entries network only, with a region lens and one global tooltip', async () => {
    await page.goto(`${BASE}/explore`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.ex-node');
    assert(!(await page.$('.ex-toolbar .seg')), 'no Explorer view switch');
    // Trial layout (owner to decide which stays): the Layout switch draws one band per domain, two per row, and back.
    const regionCount = await page.$$eval('.ex-region', (n) => n.length);
    await page.click('#ex-layout');
    await clickText('#ex-layout-list [role=option]', 'Bands (trial)');
    await page.waitForFunction(() => new URL(location.href).searchParams.get('layout') === 'bands');
    await page.waitForFunction((n) => document.querySelectorAll('rect.ex-region.band').length === n, {}, regionCount);
    const bandRows = await page.$$eval('rect.ex-region.band', (r) => new Set(r.map((x) => x.getAttribute('y'))).size);
    assert(bandRows === Math.ceil(regionCount / 2), `expected ${Math.ceil(regionCount / 2)} rows of two bands, got ${bandRows}`);
    await shot('17-explorer-bands');
    await page.click('#ex-layout');
    await clickText('#ex-layout-list [role=option]', 'Regions');
    await page.waitForFunction(() => !new URL(location.href).searchParams.get('layout') && document.querySelectorAll('circle.ex-region').length > 0);
    await page.goto(`${BASE}/explore?mode=domains`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.ex-node');
    assert(!(await page.$('.sb-module')), 'old board views fall back to the network');
    await page.goto(`${BASE}/explore?lens=governance`, { waitUntil: 'networkidle0' });
    await waitText('.ex-lens', 'Governance');
    // The lifecycle facet lights the entries that act at one stage, wherever they live, and dims the rest.
    const planning = await page.evaluate(async () => (await (await fetch('/api/model')).json()).entries.filter((e) => e.lifecycle.includes('plan')).length);
    const total = await page.evaluate(async () => (await (await fetch('/api/model')).json()).entries.length);
    assert(planning > 0 && planning < total, `expected some but not all entries to plan, got ${planning} of ${total}`);
    await page.goto(`${BASE}/explore?stage=plan`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.ex-node');
    const lit = await page.$$eval('.ex-node', (n) => [n.filter((x) => !x.classList.contains('dim')).length, n.filter((x) => x.classList.contains('dim')).length]);
    assert(lit.join('/') === `${planning}/${total - planning}`, `expected the ${planning} planning entries lit and the rest dimmed, got ${lit.join('/')}`);
    await shot('18-explorer-lens');
    // Native tooltips are replaced by one site tooltip.
    await page.goto(`${BASE}/index`, { waitUntil: 'networkidle0' });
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
    await page.goto(`${BASE}/library`, { waitUntil: 'networkidle0' });
    await page.click('.hdr-nav a[href="/index"]');
    await page.waitForFunction(() => location.pathname === '/index');
    await waitText('.page-head h1', 'Index');
    await page.waitForSelector('.rf-chip');
    const chips = await page.$$eval('.rf-chip', (n) => n.length);
    const entries = await page.evaluate(async () => (await (await fetch('/api/model')).json()).entries.length);
    assert(chips === entries, `expected every entry (${entries}) as one icon, got ${chips}`);
    // Rows are the field tree; columns are the lifecycle stages, in life order (kind is a tag, not a column).
    const stages = await page.$$eval('.rf-head b', (h) => h.map((x) => x.textContent).join('|'));
    assert(stages === 'Plan|Acquire|Store|Prepare|Use|Retire', `expected the lifecycle stages, got ${stages}`);
    // Every column header sits on one row: the grid follows the number of stages.
    const tops = await page.$$eval('.rf-head', (h) => [...new Set(h.map((x) => Math.round(x.getBoundingClientRect().top)))].length);
    assert(tops === 1, `expected the column headers on one row, got ${tops} rows`);
    await waitText('.fw-detail h2', 'entries, one screen');
    // Pointing reads the entry and lights its connections; selecting pins it in the URL.
    const chipOf = `.rf-chip[aria-label$=" ${C.title}"]`;
    await page.hover(chipOf);
    await waitText('.fw-detail h2', C.title);
    // LOOSENED until minting: entry references are issued after independent review, so cards show the record code.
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
    await page.hover(chipOf);
    await page.click(chipOf);
    await page.waitForFunction((id) => new URL(location.href).searchParams.get('node') === `e:${id}`, {}, C.id);
    await page.mouse.move(2, 2);
    await page.waitForFunction(() => !document.querySelector('.rf-card'));
    await waitText('.fw-detail h2', C.title);
    // LOOSENED until minting: the citation names the slug where it will name the entry reference.
    await waitText('.rf-cite', `Data Reference Model v1.0, ${C.id}: ${C.title}.`);
    await page.click('.rf-links button');
    await page.waitForFunction((id) => new URL(location.href).searchParams.get('node') !== `e:${id}`, {}, C.id);
  });

  await check('archived pages (Catalogue, Discover, Experimental) redirect, and the header no longer offers them', async () => {
    const cases = [
      ['/catalogue', '/index', null],
      [`/catalogue?node=e:${C.id}`, '/index', `e:${C.id}`],
      ['/framework?as=rings', '/index', null],
      [`/experimental?view=rings&node=e:${T.id}`, '/index', `e:${T.id}`],
      ['/discover', '/library', null],
      ['/home', '/', null],
      [`/?sel=${C.id}`, '/library', null],
      ['/reference', '/index', null],
      [`/reference?node=e:${C.id}`, '/index', `e:${C.id}`],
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
    await clickText('.path-card', P.title);
    await waitText('.step-heading', P.first);
    await waitText('.step-why', P.firstWhy);
    assert(!(await page.$('.step-understanding')), 'paths no longer track understanding');
    await clickText('.step-nav button', 'Next step');
    await waitText('.step-heading', P.second);
    await shot('19-path');
  });

  await check('explorer shows a path route', async () => {
    await page.goto(`${BASE}/explore?path=${P.id}`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.ex-path');
    const steps = await page.$$eval('.ex-step', (n) => n.length);
    assert(steps === P.steps, `expected ${P.steps} numbered steps, got ${steps}`);
    // The route runs through the role's core entries, which stay lit around it; the Path menu lists the roles.
    await waitText('.ex-lens', `${P.steps} steps through`);
    await page.click('#ex-path');
    const options = await page.$$eval('#ex-path-list [role=option]', (o) => o.map((x) => x.textContent));
    await page.keyboard.press('Escape');
    assert(options.length === 13 && options.includes(P.title), `expected None plus the 12 roles, got ${options.join('|')}`);
    await shot('21-path-route');
  });

  await check('codes identify records and lead straight to them', async () => {
    await page.goto(`${BASE}/library?q=ENT-001`, { waitUntil: 'networkidle0' });
    const rows = await page.$$eval('[data-row] .chip-id', (n) => n.map((x) => x.textContent));
    // LOOSENED until minting: entry references are issued after independent review, so a row shows its record code.
    // Minting restores the check that ENT-001 finds the entry and its row shows its reference (DQ.DM-01 style).
    assert(rows.length === 1 && rows[0] === 'ENT-001', `expected one row showing its code, got ${rows}`);
    await page.goto(`${BASE}/library?domain=governance`, { waitUntil: 'networkidle0' });
    await waitText('.dt-note', 'Who decides about data');
    await shot('22-environment');
  });

  await check('old information model, data model, and experimental links lead to About', async () => {
    for (const from of ['/experimental?view=map&part=lifecycle', '/model?view=data', '/model?part=paths']) {
      await page.goto(`${BASE}${from}`, { waitUntil: 'networkidle0' });
      await page.waitForFunction(() => location.pathname === '/about' && !location.search);
    }
    await page.waitForSelector('.ab-section');
    const aux = await page.$$eval('.hdr-aux a', (a) => a.map((x) => `${x.getAttribute('href')}:${Boolean(x.querySelector('svg'))}`).join(' '));
    assert(['/api/export:true /help:true', '/api/export.json:true /help:true'].includes(aux), `expected download and help icons, got ${aux}`);
    assert(!(await page.$('.ar-zone')), 'no architecture map');
    await shot('23-about');
  });

  await check(STATIC ? 'the static site offers no save' : 'save persists', async () => {
    await page.goto(`${BASE}/library?sel=${C.id}`, { waitUntil: 'networkidle0' });
    if (STATIC) {
      await waitText('.inspector .card-title', C.title);
      assert(!(await page.$$eval('.inspector button', (b) => b.some((x) => /^Save/.test(x.textContent.trim())))), 'no Save on the public site');
      return;
    }
    await clickText('.inspector button', 'Save');
    await waitText('.inspector button[aria-pressed="true"]', 'Saved');
    await page.reload({ waitUntil: 'networkidle0' });
    await waitText('.inspector button[aria-pressed="true"]', 'Saved');
  });

  await check('domain filter narrows results; the library has no view presets, type filters, or new-entry button', async () => {
    await page.goto(`${BASE}/library?domain=governance`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-row]');
    // LOOSENED until minting: rows show record codes where they will show entry references.
    const refs = await page.$$eval('[data-row] .chip-id', (n) => n.slice(0, 20).map((x) => x.textContent));
    assert(refs.length > 0 && refs.every((x) => x.startsWith('ENT-')), `expected the domain's entries, got ${refs.slice(0, 3)}`);
    assert(!(await page.$('.dt-presets')), 'no Saved or Recent views');
    assert(!(await page.$('.page-head .fbar')), 'no filter chips');
    assert(!(await page.$('.results a[href^="/new"]')), 'no new-entry button');
    await shot('04-domain-filter');
  });

  await check('empty search offers a useful next action', async () => {
    await page.goto(`${BASE}/library?q=zzqx`, { waitUntil: 'networkidle0' });
    await waitText('.empty h2', 'No matches');
  });

  await check('one header bar carries navigation and search; there is no sidebar', async () => {
    await page.goto(`${BASE}/index`, { waitUntil: 'networkidle0' });
    assert(!(await page.$('.rail')), 'no sidebar');
    const links = await page.$$eval('.hdr-nav a', (a) => a.map((x) => x.textContent.trim()).join('|'));
    assert(links === 'Home|Library|Index|Explorer|Paths|About|Evidence', `expected the primary nav, got ${links}`);
    await waitText('.hdr-version', 'Data Reference Model v1.0');
    assert(!/Practice/.test(await page.$eval('.hdr', (h) => h.textContent)), 'no Practice link');
    await waitText('.hdr-nav a[aria-current="page"]', 'Index');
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

  await check('download takes the whole catalogue in one click; the old data page leads to About', async () => {
    await page.goto(`${BASE}/library`, { waitUntil: 'networkidle0' });
    const link = await page.$eval('.hdr-aux a[download]', (a) => ({ href: a.getAttribute('href'), label: a.getAttribute('aria-label') }));
    assert(link.label.startsWith('Download the catalogue'), `expected a labelled download, got ${link.label}`);
    const res = await page.evaluate(async (href) => { const r = await fetch(href); const j = await r.json(); return { ok: r.ok, assets: j.assets?.length ?? 0 }; }, link.href);
    assert(res.ok && res.assets > 0, `expected the catalogue from ${link.href}, got ${JSON.stringify(res)}`);
    await page.goto(`${BASE}/manage`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => location.pathname === '/about');
    await shot('07-download');
  });

  await check('narrow screen: inspector becomes an accessible overlay', async () => {
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.goto(`${BASE}/library`, { waitUntil: 'networkidle0' });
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
    await page.goto(`${BASE}/library?sel=${T.id}`, { waitUntil: 'networkidle0' });
    await waitText('.inspector .card-title', T.title);
    await shot('11-dark');
  });

  await check('the landing page states the model, shows a live record and figures, and leads into the Library', async () => {
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' });
    await waitText('.ld-hero h1', 'The core data concepts.');
    await page.waitForFunction(() => document.querySelector('.ld-specimen h2')?.textContent?.trim().length > 0);
    const figures = await page.$$eval('.ld-spec-cell dd', (els) => Array.from(els, (e) => e.textContent?.trim()));
    assert(figures.length === 6 && figures.every((f) => /^[\d,]+$/.test(f ?? '')), `expected six live figures, got ${figures.join('|')}`);
    const rows = await page.$$eval('.ld-row', (els) => els.length);
    assert(rows === 10, `expected ten domain rows, got ${rows}`);
    await page.click('.ld-actions .btn-primary');
    await page.waitForFunction(() => location.pathname === '/library');
  });
  await check('evidence shows framework coverage, blind placement, authority, and the most cited sources', async () => {
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' });
    await page.click('.ld-more a[href="/evidence"]');
    await page.waitForFunction(() => location.pathname === '/evidence');
    await waitText('.page-head h1', 'Evidence');
    const rows = await page.$$eval('.ev-matrix tbody tr', (r) => r.length);
    assert(rows === 10, `expected ten domain rows, got ${rows}`);
    const rounds = await page.$$eval('#ev-blind-rounds tbody tr', (r) => r.length);
    assert(rounds === 5, `expected five blind-placement rounds, got ${rounds}`);
    await waitText('.ab-meta', 'Independently verified');
    // Every authority figure can be audited: each level opens to the entries behind it, and they link to their records.
    const lists = await page.$$('.ev-list');
    assert(lists.length >= 1, 'authority levels open to their entries');
    await page.click('.ev-list > summary');
    assert(await page.$('.ev-list[open] li a[href^="/asset/"]'), 'an opened authority list links each entry to its record');
    assert(await page.$('.hdr-nav a[href="/evidence"][aria-current="page"]'), 'the header marks Evidence as the current page');
    await shot('41-evidence');
  });
  await check('about is in the header, and its principles carry the ratio and six rules; old approach links lead there', async () => {
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${BASE}/library`, { waitUntil: 'networkidle0' });
    await page.click('.hdr-nav a[href="/about"]');
    await page.waitForFunction(() => location.pathname === '/about');
    assert(await page.$('.hdr-nav a[href="/about"][aria-current="page"]'), 'the header marks About as the current page');
    await page.goto(`${BASE}/approach`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => location.pathname === '/about');
    await waitText('.ab-formula', 'useful understanding delivered');
    assert((await page.$$('.ab-rules tbody tr')).length === 6, 'six rules');
    await shot('40-about-principles');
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
