import { describe, expect, it } from 'vitest';
import { openDatabase } from '../server/db.ts';
import { ensureSeeded } from '../server/library.ts';
import { starterBundle } from '../server/content/index.ts';
import { createApi } from '../server/app.ts';
import { AppError, parse } from '../server/errors.ts';
import { assetInputSchema } from '../shared/schema.ts';
import { DOMAINS } from '../shared/framework.ts';

// Fixtures: real starter entries (server/content/).
const ENTRY = 'data-quality';
const SEARCHED = { q: 'data quality assessment', id: 'data-quality-assessment' }; // an exact title ranks first

const db = openDatabase(':memory:');
ensureSeeded(db, starterBundle);
const api = createApi(db);
const req = (path: string, init: RequestInit & { host?: string } = {}) =>
  api.request(path, { ...init, headers: { host: init.host ?? 'localhost:4317', ...(init.headers as Record<string, string>) } });

describe('HTTP API', () => {
  it('serves meta and search', async () => {
    const meta = await (await req('/meta')).json();
    expect(meta.domains).toHaveLength(DOMAINS.length);
    const hits = await (await req(`/assets?q=${encodeURIComponent(SEARCHED.q)}`)).json();
    expect(hits[0].id).toBe(SEARCHED.id);
  });

  it('turns validation failures into field-level 400 errors', () => {
    try {
      parse(assetInputSchema, { title: '' });
      expect.unreachable();
    } catch (e) {
      expect(e).toBeInstanceOf(AppError);
      expect((e as AppError).status).toBe(400);
      expect((e as AppError).fields?.title).toBeTruthy();
    }
  });

  it('serves no editing routes: the catalogue is read-only', async () => {
    const json = { 'content-type': 'application/json' };
    expect((await req('/assets', { method: 'POST', body: '{}', headers: json })).status).toBe(404);
    expect((await req(`/assets/${ENTRY}`, { method: 'DELETE' })).status).toBe(404);
    expect((await req('/import', { method: 'POST', body: '{}', headers: json })).status).toBe(404);
    expect((await req(`/assets/${ENTRY}`)).status).toBe(200);
  });

  it('serves the library model graph with consistent counts', async () => {
    const m = await (await req('/model')).json();
    expect(m.entries).toHaveLength(m.counts.entries);
    expect(m.relations).toHaveLength(m.counts.relations);
    const ids = new Set(m.entries.map((e: { id: string }) => e.id));
    expect(m.relations.every((r: { fromId: string; toId: string }) => ids.has(r.fromId) && ids.has(r.toId))).toBe(true);
  });

  it('serves paths', async () => {
    const list = await (await req('/paths')).json();
    expect(list.length).toBeGreaterThan(0);
    expect((await req(`/paths/${list[0].id}`)).status).toBe(200);
  });

  it('returns 404 for unknown assets', async () => {
    expect((await req('/assets/nope')).status).toBe(404);
  });

  it('rejects cross-site writes: non-JSON bodies, foreign origins, and foreign hosts', async () => {
    const before = (await (await req('/meta')).json()).counts.saved;
    const simple = await req(`/assets/${ENTRY}/saved`, { method: 'PUT', body: '{}', headers: { 'content-type': 'text/plain' } });
    expect(simple.status).toBe(400);
    const foreign = await req(`/assets/${ENTRY}/saved`, { method: 'PUT', body: '{}', headers: { origin: 'https://evil.example', 'content-type': 'application/json' } });
    expect(foreign.status).toBe(400);
    const rebound = await req('/meta', { host: 'evil.example:4317' });
    expect(rebound.status).toBe(400);
    expect((await (await req('/meta')).json()).counts.saved).toBe(before);
  });

  it('allows loopback origins, including the dev server port', async () => {
    const r = await req(`/assets/${ENTRY}/saved`, { method: 'PUT', body: '{}', headers: { origin: 'http://localhost:5173', 'content-type': 'application/json' } });
    expect(r.status).toBe(200);
  });

  it('allows same-origin writes', async () => {
    const r = await req(`/assets/${ENTRY}/saved`, { method: 'PUT', body: '{}', headers: { origin: 'http://localhost:4317', 'content-type': 'application/json' } });
    expect(r.status).toBe(200);
  });
});
