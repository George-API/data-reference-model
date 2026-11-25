// Whole-library operations: deterministic export/import, seeding, and integrity checks.
import { createHash } from 'node:crypto';
import { FRAMEWORK_VERSION, RETIRED_DOMAINS, RETIRED_ENTRIES } from '../shared/framework.ts';
import { z } from 'zod';
import type { DB } from './db.ts';
import { AppError, parse } from './errors.ts';
import { deleteAsset, getAsset, insertAsset, rebuildSearchIndex, updateAsset } from './assets.ts';
import { createRelation } from './relations.ts';
import { createDomain, createSource, updateSource } from './catalog.ts';
import { upsertPath } from './paths.ts';
import { STARTER_DATE } from './content/index.ts';
import {
  ID_PATTERN,
  RELATION_BASES,
  RELATION_TYPES,
  SYMMETRIC_RELATIONS,
  assetInputSchema,
  pathSchema,
  sourceInputSchema,
  type IntegrityReport,
  type RelationType,
} from '../shared/schema.ts';

const id = z.string().regex(ID_PATTERN);
const iso = z.string().datetime();

const code = z.string().regex(/^[A-Z]{3}-\d{3,}$/).optional();
const bundleAssetMeta = z.object({ id, code, origin: z.enum(['starter', 'user']), createdAt: iso, updatedAt: iso });

const bundleSchema = z.object({
  format: z.literal('drm-library'),
  version: z.literal(2),
  domains: z.array(z.object({ id, code, name: z.string().min(1).max(60), description: z.string().max(300), position: z.number().int() })).min(1),
  sources: z.array(z.object({ id, code }).and(sourceInputSchema)),
  // Asset entries are validated field-by-field with the same schema the editor uses.
  assets: z.array(z.record(z.string(), z.unknown())),
  relations: z.array(
    z.object({
      id: z.string().min(1).max(200),
      code,
      fromId: id,
      toId: id,
      type: z.enum(RELATION_TYPES),
      basis: z.enum(RELATION_BASES),
      note: z.string().min(1).max(300),
      origin: z.enum(['starter', 'user']),
      createdAt: iso,
    }),
  ),
  saved: z.array(z.object({ assetId: id, savedAt: iso })),
  paths: z.array(pathSchema.extend({ code })).default([]),
  subdomains: z.array(z.object({ id, code, domainId: id, name: z.string().min(1).max(60), position: z.number().int() })).default([]),
  /** Which sub-domain each entry belongs to. */
  classification: z.array(z.object({ assetId: id, subdomainId: id })).default([]),
  purposes: z.array(z.object({ id, code, name: z.string().min(1).max(60), question: z.string().max(200), position: z.number().int() })).default([]),
  /** Which purpose each entry serves. */
  purposeOf: z.array(z.object({ assetId: id, purposeId: id })).default([]),
});
export type LibraryBundle = z.input<typeof bundleSchema>;

export function exportLibrary(db: DB): LibraryBundle {
  const domains = db.prepare('SELECT id, code, name, description, position FROM domains ORDER BY position').all() as LibraryBundle['domains'];
  const sources = (db.prepare('SELECT * FROM sources ORDER BY id').all() as Array<Record<string, unknown>>).map((s) => ({
    id: s.id as string,
    code: s.code as string,
    title: s.title as string,
    authors: s.authors as string,
    ...(s.year != null && { year: s.year as number }),
    ...(s.publisher != null && { publisher: s.publisher as string }),
    ...(s.url != null && { url: s.url as string }),
  }));
  const assetRows = db.prepare('SELECT * FROM assets WHERE deleted_at IS NULL ORDER BY id').all() as Array<Record<string, string | null>>;
  const aliases = db.prepare('SELECT alias FROM asset_aliases WHERE asset_id = ? ORDER BY position').pluck();
  const secondary = db.prepare('SELECT domain_id FROM asset_domains WHERE asset_id = ? ORDER BY domain_id').pluck();
  const cites = db.prepare('SELECT source_id, note FROM asset_sources WHERE asset_id = ? ORDER BY position');
  const assets = assetRows.map((a) => ({
    id: a.id,
    code: a.code,
    origin: a.origin,
    createdAt: a.created_at,
    updatedAt: a.updated_at,
    title: a.title,
    type: a.type,
    domainId: a.domain_id,
    secondaryDomainIds: secondary.all(a.id),
    summary: a.summary,
    what: a.what,
    spot: a.spot,
    use: a.use_it,
    transfer: a.transfer,
    watchOut: a.watch_out,
    ...(a.depth != null && { depth: a.depth }),
    ...(a.card_when != null && { cardWhen: a.card_when }),
    ...(a.card_how != null && { cardHow: a.card_how }),
    aliases: aliases.all(a.id),
    evidence: a.evidence,
    status: a.status,
    sources: (cites.all(a.id) as Array<{ source_id: string; note: string | null }>).map((c) => ({
      sourceId: c.source_id,
      ...(c.note != null && { note: c.note }),
    })),
  }));
  const relations = db
    .prepare(
      `SELECT r.id, r.code, r.from_id AS fromId, r.to_id AS toId, r.type, r.basis, r.note, r.origin, r.created_at AS createdAt
         FROM relations r JOIN assets f ON f.id = r.from_id JOIN assets t ON t.id = r.to_id
        WHERE f.deleted_at IS NULL AND t.deleted_at IS NULL ORDER BY r.id`,
    )
    .all() as LibraryBundle['relations'];
  const saved = db
    .prepare('SELECT s.asset_id AS assetId, s.saved_at AS savedAt FROM saved s JOIN assets a ON a.id = s.asset_id WHERE a.deleted_at IS NULL ORDER BY s.asset_id')
    .all() as LibraryBundle['saved'];
  const pathRows = db.prepare('SELECT id, code, title, summary FROM paths ORDER BY position').all() as Array<{ id: string; code: string; title: string; summary: string }>;
  const pathSteps = db.prepare('SELECT asset_id AS assetId, note FROM path_steps WHERE path_id = ? ORDER BY position');
  const paths = pathRows.map((p) => ({ ...p, steps: pathSteps.all(p.id) as Array<{ assetId: string; note: string }> }));
  const subdomains = db.prepare('SELECT id, code, domain_id AS domainId, name, position FROM subdomains ORDER BY domain_id, position').all() as LibraryBundle['subdomains'];
  const classification = db
    .prepare('SELECT id AS assetId, subdomain_id AS subdomainId FROM assets WHERE deleted_at IS NULL AND subdomain_id IS NOT NULL ORDER BY id')
    .all() as LibraryBundle['classification'];
  const purposes = db.prepare('SELECT id, code, name, question, position FROM purposes ORDER BY position').all() as LibraryBundle['purposes'];
  const purposeOf = db
    .prepare('SELECT id AS assetId, purpose_id AS purposeId FROM assets WHERE deleted_at IS NULL AND purpose_id IS NOT NULL ORDER BY id')
    .all() as LibraryBundle['purposeOf'];
  return { format: 'drm-library', version: 2, domains, sources, assets, relations, saved, paths, subdomains, classification, purposes, purposeOf } as LibraryBundle;
}

const WIPE_ORDER = [
  'path_steps',
  'paths',
  'saved',
  'recent',
  'relations',
  'asset_sources',
  'asset_domains',
  'asset_aliases',
  'assets',
  'sources',
  'subdomains',
  'purposes',
  'domains',
  'assets_fts',
];

/**
 * Replace the whole library with a bundle, atomically. Every record passes the same
 * validation as interactive edits; any failure rolls back and leaves the library untouched.
 */
export function importLibrary(db: DB, raw: unknown): { assets: number; relations: number } {
  const bundle = parse(bundleSchema, raw);
  db.transaction(() => {
    for (const t of WIPE_ORDER) db.prepare(`DELETE FROM ${t}`).run();
    // An imported library may predate the current framework or starter content; the next starter sync re-adopts both.
    db.prepare("DELETE FROM meta WHERE key IN ('framework', 'starter')").run();
    for (const d of [...bundle.domains].sort((a, b) => a.position - b.position)) createDomain(db, d, d.id);
    for (const s of bundle.sources) createSource(db, s, { id: s.id, at: STARTER_DATE });
    for (const entry of bundle.assets) {
      const meta = parse(bundleAssetMeta, entry);
      let data;
      try {
        data = parse(assetInputSchema, entry);
      } catch (e) {
        throw e instanceof AppError ? new AppError(400, `Asset “${meta.id}”: ${e.message}`, e.fields) : e;
      }
      insertAsset(db, data, { id: meta.id, origin: meta.origin, createdAt: meta.createdAt, updatedAt: meta.updatedAt });
    }
    for (const r of bundle.relations) {
      try {
        createRelation(db, r, { id: r.id, origin: r.origin, at: r.createdAt });
      } catch (e) {
        throw e instanceof AppError ? new AppError(400, `Connection ${r.fromId} → ${r.toId}: ${e.message}`) : e;
      }
    }
    const assetExists = db.prepare('SELECT 1 FROM assets WHERE id = ?');
    const save = db.prepare('INSERT INTO saved (asset_id, saved_at) VALUES (?, ?)');
    for (const s of bundle.saved) if (assetExists.get(s.assetId)) save.run(s.assetId, s.savedAt);
    bundle.paths.forEach((p, i) => upsertPath(db, p, i));
    applySubdomains(db, bundle);
    // Restore permanent codes. Two passes avoid clashing with codes the triggers just assigned.
    restoreCodes(db, [
      ['domains', 'DOM', bundle.domains],
      ['assets', 'ENT', bundle.assets.map((a) => parse(bundleAssetMeta, a))],
      ['relations', 'REL', bundle.relations],
      ['sources', 'SRC', bundle.sources],
      ['paths', 'PTH', bundle.paths],
      ['subdomains', 'SUB', bundle.subdomains ?? []],
      ['purposes', 'PUR', bundle.purposes ?? []],
    ]);
    rebuildSearchIndex(db);
    const report = checkIntegrity(db);
    if (!report.ok) throw new AppError(400, `Import failed integrity checks: ${report.problems.join('; ')}`);
    db.prepare("INSERT INTO meta (key, value) VALUES ('seeded', '1') ON CONFLICT(key) DO NOTHING").run();
  })();
  return { assets: bundle.assets.length, relations: bundle.relations.length };
}

/**
 * After an import, give records the codes the bundle carried. Records without one keep the code
 * the insert trigger assigned, renumbered past the bundle's codes; each sequence then continues
 * from the highest code in use.
 */
function restoreCodes(db: DB, kinds: Array<[table: string, prefix: string, rows: Array<{ id: string; code?: string }>]>) {
  for (const [table, prefix, rows] of kinds) {
    if (rows.some((r) => r.code)) {
      db.prepare(`UPDATE ${table} SET code = '~' || id`).run();
      const set = db.prepare(`UPDATE ${table} SET code = ? WHERE id = ?`);
      for (const r of rows) if (r.code) set.run(r.code, r.id);
      let n = Math.max(0, ...rows.map((r) => (r.code ? Number(r.code.slice(4)) : 0)));
      for (const r of rows) if (!r.code) set.run(`${prefix}-${String(++n).padStart(3, '0')}`, r.id);
    }
    db.prepare(`UPDATE code_seq SET last = (SELECT coalesce(max(CAST(substr(code, 5) AS INTEGER)), 0) FROM ${table}) WHERE prefix = ?`).run(prefix);
  }
}

/**
 * Move an existing library onto the current framework, once per framework version:
 * starter entries go to their framework home, entries in retired domains follow the successor,
 * sub-domains outside the framework are removed (their entries are re-placed after), and
 * retired starter domains are deleted once empty. User-created domains are left alone.
 */
function adoptFramework(db: DB, bundle: LibraryBundle): boolean {
  const current = Number(db.prepare("SELECT value FROM meta WHERE key = 'framework'").pluck().get() ?? 0);
  if (current >= FRAMEWORK_VERSION) return false;
  const home = new Map(bundle.assets.map((a) => [a.id, a.domainId]));
  const framework = new Set(bundle.domains.map((d) => d.id));
  const move = db.prepare('UPDATE assets SET domain_id = ?, subdomain_id = NULL WHERE id = ? AND domain_id <> ?');
  for (const [id, domainId] of home) move.run(domainId, id, domainId);
  const rehome = db.prepare('UPDATE assets SET domain_id = ?, subdomain_id = NULL WHERE domain_id = ?');
  const copyAlso = db.prepare('INSERT OR IGNORE INTO asset_domains (asset_id, domain_id) SELECT asset_id, ? FROM asset_domains WHERE domain_id = ?');
  const dropAlso = db.prepare('DELETE FROM asset_domains WHERE domain_id = ?');
  for (const [old, next] of Object.entries(RETIRED_DOMAINS)) {
    rehome.run(next, old);
    copyAlso.run(next, old);
    dropAlso.run(old);
  }
  db.prepare('DELETE FROM asset_domains WHERE domain_id = (SELECT domain_id FROM assets WHERE id = asset_id)').run();
  // Curation retires starter entries whose idea now lives in another entry. Untouched copies are soft-deleted
  // (restorable like any deletion); copies a person has edited are theirs, so they stay.
  const untouched = db.prepare("SELECT 1 FROM assets WHERE id = ? AND origin = 'starter' AND updated_at = created_at AND deleted_at IS NULL");
  for (const id of Object.keys(RETIRED_ENTRIES)) if (untouched.get(id)) deleteAsset(db, id);
  const keep = JSON.stringify((bundle.subdomains ?? []).map((s) => s.id));
  db.prepare('DELETE FROM subdomains WHERE id NOT IN (SELECT value FROM json_each(?))').run(keep);
  const dropEmpty = db.prepare('DELETE FROM domains WHERE id = ? AND NOT EXISTS (SELECT 1 FROM subdomains WHERE domain_id = ?)');
  for (const old of Object.keys(RETIRED_DOMAINS)) if (!framework.has(old)) dropEmpty.run(old, old);
  // Framework order first, then any user-created domains in their existing order.
  const order = [...bundle.domains.map((d) => d.id), ...(db.prepare('SELECT id FROM domains ORDER BY position').pluck().all() as string[]).filter((id) => !framework.has(id))];
  const place = db.prepare('UPDATE domains SET position = ? WHERE id = ?');
  order.forEach((id, i) => place.run(1000 + i, id));
  db.prepare('UPDATE domains SET position = position - 1000').run();
  db.prepare("INSERT INTO meta (key, value) VALUES ('framework', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(String(FRAMEWORK_VERSION));
  return true;
}

/** After a restructure, codes read in framework order: DOM-001 is the first domain, SUB-001 its first sub-domain. */
function renumberFrameworkCodes(db: DB, bundle: LibraryBundle) {
  const domainIds = db.prepare('SELECT id FROM domains ORDER BY position').pluck().all() as string[];
  const subOrder = new Map((bundle.subdomains ?? []).map((s, i) => [s.id, i]));
  const subIds = (db.prepare('SELECT s.id FROM subdomains s JOIN domains d ON d.id = s.domain_id ORDER BY d.position, s.position').all() as Array<{ id: string }>)
    .map((r) => r.id)
    .sort((a, b) => (subOrder.get(a) ?? 1e9) - (subOrder.get(b) ?? 1e9));
  for (const [table, prefix, ids] of [['domains', 'DOM', domainIds], ['subdomains', 'SUB', subIds]] as const) {
    db.prepare(`UPDATE ${table} SET code = '~' || id`).run();
    const set = db.prepare(`UPDATE ${table} SET code = ? WHERE id = ?`);
    ids.forEach((id, i) => set.run(`${prefix}-${String(i + 1).padStart(3, '0')}`, id));
    db.prepare('UPDATE code_seq SET last = ? WHERE prefix = ?').run(ids.length, prefix);
  }
}

/**
 * Bring an existing library up to date with the current starter content, without touching
 * the user's work: adds new starter items, refreshes starter items the user has never edited
 * (updated_at === created_at), and never restores anything the user deleted.
 *
 * Skipped when the starter content and the framework's retirement rules match the last completed sync
 * (a hash kept in meta), so an unchanged boot costs one hash rather than a full pass.
 */
export function syncStarter(db: DB, bundleFn: () => LibraryBundle): { added: number; refreshed: number } {
  const raw = bundleFn();
  const hash = createHash('sha256').update(JSON.stringify([FRAMEWORK_VERSION, RETIRED_DOMAINS, RETIRED_ENTRIES, raw])).digest('hex');
  if (db.prepare("SELECT value FROM meta WHERE key = 'starter'").pluck().get() === hash) return { added: 0, refreshed: 0 };
  const bundle = parse(bundleSchema, raw);
  let added = 0;
  let refreshed = 0;
  const skip = (e: unknown) => {
    if (!(e instanceof AppError)) throw e; // conflicts with user content are skipped, not fatal
  };
  db.transaction(() => {
    // Domains are the framework's top tier: curated, so they always follow the starter version.
    const domainExists = db.prepare('SELECT 1 FROM domains WHERE id = ?');
    const domainRefresh = db.prepare('UPDATE domains SET name = ?, description = ? WHERE id = ? AND (name <> ? OR description <> ?)');
    for (const d of bundle.domains) {
      if (!domainExists.get(d.id)) {
        try {
          createDomain(db, d, d.id);
          added++;
        } catch (e) {
          skip(e);
        }
      } else if (domainRefresh.run(d.name, d.description, d.id, d.name, d.description).changes) {
        refreshed++;
      }
    }
    const restructured = adoptFramework(db, bundle);

    const sourceRow = db.prepare('SELECT created_at, updated_at, title, authors, year, publisher, url FROM sources WHERE id = ?');
    const sourceUntouched = db.prepare('UPDATE sources SET updated_at = created_at WHERE id = ?');
    for (const s of bundle.sources) {
      const row = sourceRow.get(s.id) as Record<string, unknown> | undefined;
      if (!row) {
        createSource(db, s, { id: s.id, at: STARTER_DATE });
        added++;
      } else if (row.updated_at === row.created_at && (row.title !== s.title || row.authors !== s.authors || (row.year ?? undefined) !== s.year || (row.publisher ?? undefined) !== s.publisher)) {
        updateSource(db, s.id, s);
        sourceUntouched.run(s.id);
        refreshed++;
      }
    }

    const assetRow = db.prepare('SELECT origin, created_at, updated_at, deleted_at FROM assets WHERE id = ?');
    for (const entry of bundle.assets) {
      const meta = parse(bundleAssetMeta, entry);
      const data = parse(assetInputSchema, entry);
      const row = assetRow.get(meta.id) as { origin: string; created_at: string; updated_at: string; deleted_at: string | null } | undefined;
      try {
        if (!row) {
          insertAsset(db, data, { id: meta.id, origin: meta.origin, createdAt: meta.createdAt, updatedAt: meta.updatedAt });
          added++;
        } else if (!row.deleted_at && row.origin === 'starter' && row.updated_at === row.created_at && contentDiffers(db, meta.id, data)) {
          updateAsset(db, meta.id, data, { updatedAt: row.updated_at });
          refreshed++;
        }
      } catch (e) {
        skip(e);
      }
    }

    const relRow = db.prepare('SELECT origin, created_at, updated_at, type, basis, note FROM relations WHERE id = ?');
    const relRefresh = db.prepare('UPDATE relations SET type = ?, basis = ?, note = ? WHERE id = ?');
    for (const r of bundle.relations) {
      const row = relRow.get(r.id) as { origin: string; created_at: string; updated_at: string; type: string; basis: string; note: string } | undefined;
      if (!row) {
        try {
          createRelation(db, r, { id: r.id, origin: r.origin, at: r.createdAt });
          added++;
        } catch (e) {
          skip(e);
        }
      } else if (row.origin === 'starter' && row.updated_at === row.created_at && (row.type !== r.type || row.basis !== r.basis || row.note !== r.note)) {
        relRefresh.run(r.type, r.basis, r.note, r.id);
        refreshed++;
      }
    }

    // Starter links the curated content no longer contains are retired too, unless someone edited them.
    // Links that touch a retired (soft-deleted) entry are kept, so restoring the entry restores its links.
    const keep = new Set(bundle.relations.map((r) => r.id));
    const stale = db
      .prepare(
        `SELECT r.id FROM relations r JOIN assets a ON a.id = r.from_id JOIN assets b ON b.id = r.to_id
          WHERE r.origin = 'starter' AND r.updated_at = r.created_at AND a.deleted_at IS NULL AND b.deleted_at IS NULL`,
      )
      .all() as Array<{ id: string }>;
    const retire = db.prepare('DELETE FROM relations WHERE id = ?');
    for (const r of stale) if (!keep.has(r.id)) retire.run(r.id);

    // Sub-domains and the classification are curated content: always follow the starter version.
    applySubdomains(db, bundle);

    // Paths are curated content: always follow the starter version.
    const assetExists = db.prepare('SELECT 1 FROM assets WHERE id = ?');
    const pathExists = db.prepare('SELECT 1 FROM paths WHERE id = ?');
    bundle.paths.forEach((p, i) => {
      const steps = p.steps.filter((st) => assetExists.get(st.assetId));
      if (steps.length < 2) return;
      if (!pathExists.get(p.id)) added++;
      upsertPath(db, { ...p, steps }, i);
    });

    if (restructured) renumberFrameworkCodes(db, bundle);
    const report = checkIntegrity(db);
    if (!report.ok) throw new AppError(400, `Starter sync failed integrity checks: ${report.problems.join('; ')}`);
    db.prepare("INSERT INTO meta (key, value) VALUES ('starter', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(hash);
  })();
  return { added, refreshed };
}

const ASSET_FIELDS = ['title', 'type', 'domainId', 'secondaryDomainIds', 'summary', 'what', 'spot', 'use', 'transfer', 'watchOut', 'depth', 'cardWhen', 'cardHow', 'aliases', 'evidence', 'status', 'sources'] as const;
function contentDiffers(db: DB, id: string, data: Record<string, unknown>): boolean {
  const current = getAsset(db, id) as unknown as Record<string, unknown>;
  const norm = (v: unknown) => JSON.stringify(v, (_k, x) => (x === undefined ? null : x));
  const sorted = (v: unknown) => (Array.isArray(v) && v.every((x) => typeof x === 'string') ? [...v].sort() : v);
  return ASSET_FIELDS.some((f) => norm(f === 'secondaryDomainIds' ? sorted(current[f]) : current[f]) !== norm(f === 'secondaryDomainIds' ? sorted(data[f]) : data[f]));
}

/** Seed the starter library once, on a fresh database. */
export function ensureSeeded(db: DB, bundle: () => LibraryBundle): boolean {
  const seeded = db.prepare("SELECT 1 FROM meta WHERE key = 'seeded'").get();
  if (seeded) return false;
  importLibrary(db, bundle());
  return true;
}

/** Insert or update sub-domains, then place entries in them (only within the entry's home domain). */
function applySubdomains(db: DB, bundle: LibraryBundle) {
  const domainExists = db.prepare('SELECT 1 FROM domains WHERE id = ?');
  const upsert = db.prepare(
    `INSERT INTO subdomains (id, domain_id, name, position) VALUES (@id, @domainId, @name, @position)
     ON CONFLICT(id) DO UPDATE SET name = excluded.name, position = excluded.position`,
  );
  for (const s of bundle.subdomains ?? []) if (domainExists.get(s.domainId)) upsert.run(s);
  const place = db.prepare(
    `UPDATE assets SET subdomain_id = @subdomainId
      WHERE id = @assetId AND domain_id = (SELECT domain_id FROM subdomains WHERE id = @subdomainId)`,
  );
  for (const c of bundle.classification ?? []) place.run(c);

  const purpose = db.prepare(
    `INSERT INTO purposes (id, name, question, position) VALUES (@id, @name, @question, @position)
     ON CONFLICT(id) DO UPDATE SET name = excluded.name, question = excluded.question, position = excluded.position`,
  );
  for (const p of bundle.purposes ?? []) purpose.run(p);
  const serve = db.prepare('UPDATE assets SET purpose_id = @purposeId WHERE id = @assetId AND EXISTS (SELECT 1 FROM purposes WHERE id = @purposeId)');
  for (const p of bundle.purposeOf ?? []) serve.run(p);
}

export function checkIntegrity(db: DB): IntegrityReport {
  const problems: string[] = [];
  const all = <T>(sql: string) => db.prepare(sql).all() as T[];
  const count = (sql: string) => db.prepare(sql).pluck().get() as number;

  const ic = db.pragma('integrity_check', { simple: true });
  if (ic !== 'ok') problems.push(`SQLite integrity check: ${String(ic)}`);
  const fk = db.pragma('foreign_key_check') as unknown[];
  if (fk.length) problems.push(`${fk.length} broken foreign key reference(s)`);

  const live = count('SELECT count(*) FROM assets WHERE deleted_at IS NULL');
  const indexed = count('SELECT count(*) FROM assets_fts');
  const missing = count('SELECT count(*) FROM assets a WHERE a.deleted_at IS NULL AND NOT EXISTS (SELECT 1 FROM assets_fts f WHERE f.asset_id = a.id)');
  if (missing || indexed !== live) problems.push(`Search index out of sync (${indexed} indexed, ${live} assets)`);

  for (const r of all<{ id: string }>('SELECT a.id FROM assets a JOIN subdomains s ON s.id = a.subdomain_id WHERE s.domain_id <> a.domain_id')) {
    problems.push(`Entry “${r.id}” is in a sub-domain of another domain`);
  }
  for (const r of all<{ id: string }>('SELECT a.id FROM assets a JOIN asset_domains d ON d.asset_id = a.id AND d.domain_id = a.domain_id')) {
    problems.push(`Asset “${r.id}” lists its primary domain as secondary`);
  }
  const symmetric = [...SYMMETRIC_RELATIONS].map((t) => `'${t satisfies RelationType}'`).join(',');
  for (const r of all<{ a: string; b: string; type: string }>(
    `SELECT r1.from_id a, r1.to_id b, r1.type FROM relations r1 JOIN relations r2
       ON r1.type = r2.type AND r1.from_id = r2.to_id AND r1.to_id = r2.from_id AND r1.from_id < r1.to_id
      WHERE r1.type IN (${symmetric})`,
  )) {
    problems.push(`Duplicate symmetric link ${r.a} ↔ ${r.b} (${r.type})`);
  }

  return {
    ok: problems.length === 0,
    problems,
    stats: {
      assets: live,
      deletedAssets: count('SELECT count(*) FROM assets WHERE deleted_at IS NOT NULL'),
      relations: count('SELECT count(*) FROM relations'),
      sources: count('SELECT count(*) FROM sources'),
      domains: count('SELECT count(*) FROM domains'),
      paths: count('SELECT count(*) FROM paths'),
    },
  };
}
