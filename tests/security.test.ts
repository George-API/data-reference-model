// The public perimeter: the website is read-only, and every response carries the same strict headers
// whether it comes from the Node server or from Vercel's static hosting.
import { readFileSync } from 'node:fs';
import { Hono } from 'hono';
import { describe, expect, it } from 'vitest';
import { openDatabase } from '../server/db.ts';
import { ensureSeeded } from '../server/library.ts';
import { starterBundle } from '../server/content/index.ts';
import { createApi } from '../server/app.ts';
import { SECURITY_HEADERS, securityHeaders } from '../server/security.ts';

const db = openDatabase(':memory:');
ensureSeeded(db, starterBundle);
const ENTRY = 'data-quality';

const site = new Hono();
site.use('*', securityHeaders());
site.route('/api', createApi(db, { readOnly: true }));
const req = (path: string, init: RequestInit = {}) => site.request(path, { ...init, headers: { host: 'datareferencemodel.org', ...(init.headers as Record<string, string>) } });

describe('public read-only mode', () => {
  it('serves reads to any host and says it is read-only', async () => {
    const res = await req('/api/meta');
    expect(res.status).toBe(200);
    expect((await res.json()).readOnly).toBe(true);
    expect((await req(`/api/assets/${ENTRY}`)).status).toBe(200);
  });

  it('refuses every write, so visitors cannot change shared state', async () => {
    const json = { 'content-type': 'application/json', origin: 'https://datareferencemodel.org' };
    for (const [method, path] of [
      ['POST', `/api/assets/${ENTRY}/view`],
      ['PUT', `/api/assets/${ENTRY}/saved`],
      ['DELETE', `/api/assets/${ENTRY}/saved`],
      ['POST', '/api/assets'],
    ] as const) {
      const res = await req(path, { method, headers: json });
      expect(res.status, `${method} ${path}`).toBe(405);
    }
    const saved = (await (await req(`/api/assets/${ENTRY}`)).json()) as { saved: boolean };
    expect(saved.saved).toBe(false);
  });

  it('serves no integrity report: checks run in the CLI and on import, not over HTTP', async () => {
    expect((await req('/api/integrity')).status).toBe(404);
  });

  it('keeps the local perimeter by default: non-loopback hosts are refused', async () => {
    const local = createApi(db);
    expect((await local.request('/meta', { headers: { host: 'datareferencemodel.org' } })).status).toBe(400);
    expect((await (await local.request('/meta', { headers: { host: 'localhost:4317' } })).json()).readOnly).toBe(false);
  });
});

describe('security headers', () => {
  it('are on every response, errors included', async () => {
    for (const path of ['/api/meta', '/api/assets/no-such-entry']) {
      const res = await req(path);
      for (const [name, value] of Object.entries(SECURITY_HEADERS)) expect(res.headers.get(name), `${name} on ${path}`).toBe(value);
    }
  });

  it('forbid framing, inline script, and third-party loads', () => {
    const csp = SECURITY_HEADERS['Content-Security-Policy']!;
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("script-src 'self'");
    expect(csp).not.toMatch(/unsafe-inline|unsafe-eval|https?:/);
  });

  it('are the ones vercel.json serves', () => {
    const cfg = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8')) as { headers: Array<{ source: string; headers: Array<{ key: string; value: string }> }> };
    const all = cfg.headers.find((h) => h.source === '/(.*)');
    expect(Object.fromEntries(all!.headers.map((h) => [h.key, h.value]))).toEqual(SECURITY_HEADERS);
  });
});
