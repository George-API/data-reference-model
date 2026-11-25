import type { DB } from './db.ts';
import { ENTRY_REFS, RETIRED_REFS } from '../shared/framework.ts';
import { AppError, notFound } from './errors.ts';
import {
  HIERARCHICAL_RELATIONS,
  RELATION_LABEL,
  type AliasType,
  type AssetData,
  type AssetDetail,
  type AssetListItem,
  type AssetStatus,
  type AssetType,
  type Authority,
  type LifecycleStage,
  type RelatedAsset,
  type RelationType,
  type RoleTag,
  type SearchMatch,
} from '../shared/schema.ts';

interface AssetRow {
  code: string;
  id: string;
  type: AssetType;
  title: string;
  definition: string;
  explanation: string;
  use_it: string;
  example: string;
  scope_note: string | null;
  watch_out: string;
  authority: Authority;
  roles: string;
  foundation: number;
  lifecycle: string;
  reviewed: string | null;
  history: string | null;
  status: AssetStatus;
  origin: 'starter' | 'user';
  domain_id: string;
  subdomain_id: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export const now = () => new Date().toISOString();

export function slugify(title: string): string {
  const base = title
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
    .replace(/-+$/g, '');
  return base || 'asset';
}

function uniqueAssetId(db: DB, title: string): string {
  const base = slugify(title);
  const exists = db.prepare('SELECT 1 FROM assets WHERE id = ?');
  let id = base;
  for (let n = 2; exists.get(id); n++) id = `${base}-${n}`;
  return id;
}

// ---------- Search index (derived) ----------

function reindexAsset(db: DB, id: string): void {
  db.prepare('DELETE FROM assets_fts WHERE asset_id = ?').run(id);
  const a = db.prepare('SELECT * FROM assets WHERE id = ? AND deleted_at IS NULL').get(id) as AssetRow | undefined;
  if (!a) return;
  const aliases = (db.prepare('SELECT alias FROM asset_aliases WHERE asset_id = ? ORDER BY position').all(id) as { alias: string }[])
    .map((r) => r.alias)
    .join(' · ');
  const body = [a.explanation, a.use_it, a.example, a.scope_note ?? '', a.watch_out].join('\n');
  // The FTS column named summary holds the definition (the index is derived and keeps its v1 layout).
  db.prepare('INSERT INTO assets_fts (asset_id, title, aliases, summary, body) VALUES (?, ?, ?, ?, ?)').run(
    id,
    a.title,
    aliases,
    a.definition,
    body,
  );
}

export function rebuildSearchIndex(db: DB): void {
  db.transaction(() => {
    db.prepare('DELETE FROM assets_fts').run();
    const ids = db.prepare('SELECT id FROM assets WHERE deleted_at IS NULL').pluck().all() as string[];
    for (const id of ids) reindexAsset(db, id);
  })();
}

// ---------- Writes ----------

function assertReferences(db: DB, data: AssetData): void {
  if (!db.prepare('SELECT 1 FROM domains WHERE id = ?').get(data.domainId)) {
    throw new AppError(400, `Unknown domain “${data.domainId}”`, { domainId: 'Choose an existing domain' });
  }
  const sourceExists = db.prepare('SELECT 1 FROM sources WHERE id = ?');
  for (const s of data.sources) {
    if (!sourceExists.get(s.sourceId)) throw new AppError(400, `Unknown source “${s.sourceId}”`, { sources: 'Choose an existing source' });
  }
}

function assertTitleFree(db: DB, title: string, exceptId?: string): void {
  const clash = db
    .prepare('SELECT id FROM assets WHERE lower(title) = lower(?) AND deleted_at IS NULL AND id IS NOT ?')
    .get(title, exceptId ?? null) as { id: string } | undefined;
  if (clash) throw new AppError(409, `An entry named “${title}” already exists`, { title: 'Choose a distinct title, or edit the existing entry' });
}

function writeChildren(db: DB, id: string, data: AssetData): void {
  db.prepare('DELETE FROM asset_aliases WHERE asset_id = ?').run(id);
  db.prepare('DELETE FROM asset_sources WHERE asset_id = ?').run(id);
  const alias = db.prepare('INSERT INTO asset_aliases (asset_id, alias, type, position) VALUES (?, ?, ?, ?)');
  data.aliases.forEach((a, i) => alias.run(id, a.term, a.type, i));
  const src = db.prepare('INSERT INTO asset_sources (asset_id, source_id, note, section, position) VALUES (?, ?, ?, ?, ?)');
  data.sources.forEach((s, i) => src.run(id, s.sourceId, s.note ?? null, s.section ?? null, i));
}

/** The stored row's columns for an entry's content. Facets are JSON text; optional fields are null. */
function rowOf(data: AssetData) {
  return {
    type: data.type,
    title: data.title,
    definition: data.definition,
    explanation: data.explanation,
    use: data.use,
    example: data.example,
    scopeNote: data.scopeNote ?? null,
    watchOut: data.watchOut,
    authority: data.authority,
    roles: JSON.stringify(data.roles),
    foundation: data.foundation ? 1 : 0,
    lifecycle: JSON.stringify(data.lifecycle),
    reviewed: data.reviewed ?? null,
    history: data.history ?? null,
    status: data.status,
    domainId: data.domainId,
  };
}

export function insertAsset(
  db: DB,
  data: AssetData,
  opts: { id?: string; origin?: 'starter' | 'user'; createdAt?: string; updatedAt?: string } = {},
): string {
  return db.transaction(() => {
    assertReferences(db, data);
    assertTitleFree(db, data.title);
    const id = opts.id ?? uniqueAssetId(db, data.title);
    const created = opts.createdAt ?? now();
    db.prepare(
      `INSERT INTO assets (id, type, title, definition, explanation, use_it, example, scope_note, watch_out, authority, roles, foundation, lifecycle, reviewed, history, status, origin, domain_id, created_at, updated_at)
       VALUES (@id, @type, @title, @definition, @explanation, @use, @example, @scopeNote, @watchOut, @authority, @roles, @foundation, @lifecycle, @reviewed, @history, @status, @origin, @domainId, @created, @updated)`,
    ).run({
      ...rowOf(data),
      id,
      origin: opts.origin ?? 'user',
      created,
      updated: opts.updatedAt ?? created,
    });
    writeChildren(db, id, data);
    reindexAsset(db, id);
    return id;
  })();
}

export function updateAsset(db: DB, id: string, data: AssetData, opts: { updatedAt?: string } = {}): void {
  db.transaction(() => {
    const existing = db.prepare('SELECT id FROM assets WHERE id = ? AND deleted_at IS NULL').get(id);
    if (!existing) throw notFound('Entry');
    assertReferences(db, data);
    assertTitleFree(db, data.title, id);
    db.prepare(
      `UPDATE assets SET type=@type, title=@title, definition=@definition, explanation=@explanation, use_it=@use, example=@example,
       scope_note=@scopeNote, watch_out=@watchOut, authority=@authority, roles=@roles, foundation=@foundation, lifecycle=@lifecycle,
       reviewed=@reviewed, history=@history, status=@status, domain_id=@domainId, updated_at=@updated WHERE id=@id`,
    ).run({ ...rowOf(data), id, updated: opts.updatedAt ?? now() });
    db.prepare('UPDATE assets SET subdomain_id = NULL WHERE id = ? AND subdomain_id NOT IN (SELECT id FROM subdomains WHERE domain_id = assets.domain_id)').run(id);
    writeChildren(db, id, data);
    reindexAsset(db, id);
  })();
}

/** Soft delete: the asset and its links disappear from every view, but can be restored exactly. */
export function deleteAsset(db: DB, id: string): void {
  db.transaction(() => {
    const r = db.prepare('UPDATE assets SET deleted_at = ? WHERE id = ? AND deleted_at IS NULL').run(now(), id);
    if (r.changes === 0) throw notFound('Entry');
    reindexAsset(db, id);
  })();
}

// ---------- Personal state ----------

const RECENT_LIMIT = 30;

export function recordView(db: DB, id: string): void {
  db.transaction(() => {
    if (!db.prepare('SELECT 1 FROM assets WHERE id = ? AND deleted_at IS NULL').get(id)) throw notFound('Entry');
    // Strictly increasing timestamps keep the order stable even within one millisecond.
    const last = db.prepare('SELECT max(viewed_at) FROM recent').pluck().get() as string | null;
    let at = now();
    if (last && at <= last) at = new Date(Date.parse(last) + 1).toISOString();
    db.prepare('INSERT INTO recent (asset_id, viewed_at) VALUES (?, ?) ON CONFLICT(asset_id) DO UPDATE SET viewed_at = excluded.viewed_at').run(id, at);
    db.prepare('DELETE FROM recent WHERE asset_id NOT IN (SELECT asset_id FROM recent ORDER BY viewed_at DESC LIMIT ?)').run(RECENT_LIMIT);
  })();
}

export function setSaved(db: DB, id: string, saved: boolean): void {
  if (!db.prepare('SELECT 1 FROM assets WHERE id = ? AND deleted_at IS NULL').get(id)) throw notFound('Entry');
  if (saved) db.prepare('INSERT OR IGNORE INTO saved (asset_id, saved_at) VALUES (?, ?)').run(id, now());
  else db.prepare('DELETE FROM saved WHERE asset_id = ?').run(id);
}

// ---------- Reads ----------

interface ListQuery {
  q?: string;
  type?: AssetType;
  domain?: string;
  view?: 'all' | 'recent' | 'saved';
}

/** Lowercased, accent-free word tokens. */
function tokenize(q: string, limit = 8): string[] {
  return q
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, limit);
}

/** Light English suffix folding: "biases" → "bias", "studies" → "study", "loops" → "loop". */
function foldSuffix(t: string): string {
  if (t.length <= 4) return t;
  if (t.endsWith('ies')) return `${t.slice(0, -3)}y`;
  if (/(ss|x|z|ch|sh|s)es$/.test(t)) return t.slice(0, -2);
  if (t.endsWith('s') && !t.endsWith('ss')) return t.slice(0, -1);
  if (t.length > 5 && t.endsWith('ing')) return t.slice(0, -3);
  if (t.length > 5 && t.endsWith('ed')) return t.slice(0, -2);
  return t;
}

/**
 * Every token becomes quoted prefix terms (the token and its folded form), so
 * inflections match and user input can never inject FTS syntax.
 */
function toFtsQuery(tokens: string[]): string {
  return tokens
    .map((t) => {
      const f = foldSuffix(t);
      return f === t || t.startsWith(f) ? `"${f}"*` : `("${t}"* OR "${f}"*)`;
    })
    .join(' ');
}

/** Loose prefix check that tolerates simple inflections (e.g. "biases" ~ "bias"). */
function fieldMatches(field: string, tokens: string[]): boolean {
  const words = tokenize(field, Infinity);
  return tokens.every((t) => {
    const f = foldSuffix(t);
    return words.some((w) => w.startsWith(t) || w.startsWith(f));
  });
}

function highlight(text: string, tokens: string[]): string {
  const stems = tokens.map(foldSuffix);
  return text.replace(/[\p{L}\p{N}]+/gu, (w) => {
    const plain = w.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
    return stems.some((s) => plain.startsWith(s)) ? `\u0002${w}\u0003` : w;
  });
}

/** Permanent reference (DE.RR-03) to entry id. A retired reference resolves to the entry that now carries it. */
const REF_ENTRY = new Map(Object.entries(ENTRY_REFS).map(([id, ref]) => [ref, id]));
function entryForRef(ref: string): string | undefined {
  let r: string | null | undefined = ref;
  for (let hops = 0; r && hops < 8; hops++) {
    const id = REF_ENTRY.get(r);
    if (id) return id;
    r = RETIRED_REFS[r];
  }
  return undefined;
}

export function listAssets(db: DB, query: ListQuery): AssetListItem[] {
  const q = query.q?.trim() ?? '';
  const code = /^ent-?\s*(\d{1,4})$/i.exec(q);
  const ref = /^([A-Z]{2})\.([A-Z]{2})-(\d{1,3})$/i.exec(q);
  const tokens = q && !code && !ref ? tokenize(q) : [];
  const where: string[] = ['a.deleted_at IS NULL'];
  const params: Record<string, unknown> = {};
  if (code) {
    where.push('a.code = @code');
    params.code = `ENT-${code[1]!.padStart(3, '0')}`;
  } else if (ref) {
    // An unknown reference finds nothing rather than falling back to a word search on its letters.
    where.push('a.id = @refId');
    params.refId = entryForRef(`${ref[1]}.${ref[2]}-${ref[3]!.padStart(2, '0')}`.toUpperCase()) ?? null;
  }
  let join = '';
  let order = 'lower(a.title)';

  if (query.view === 'saved') {
    join += ' JOIN saved sv ON sv.asset_id = a.id';
    order = 'sv.saved_at DESC';
  } else if (query.view === 'recent') {
    join += ' JOIN recent rc ON rc.asset_id = a.id';
    order = 'rc.viewed_at DESC';
  }
  if (query.type) {
    where.push('a.type = @type');
    params.type = query.type;
  }
  if (query.domain) {
    where.push('a.domain_id = @domain');
    params.domain = query.domain;
  }
  let select = 'NULL AS excerpt, NULL AS aliases';
  if (tokens.length) {
    join += ` JOIN (SELECT asset_id, bm25(assets_fts, 0, 10.0, 8.0, 3.0, 1.0) AS rank,
                    snippet(assets_fts, 4, char(2), char(3), '…', 16) AS excerpt
               FROM assets_fts WHERE assets_fts MATCH @match) f ON f.asset_id = a.id`;
    // Aliases come with the row (unit-separator joined) so explaining a match needs no query per hit.
    select = `f.excerpt AS excerpt,
              (SELECT group_concat(x.alias, char(31) ORDER BY x.position) FROM asset_aliases x WHERE x.asset_id = a.id) AS aliases`;
    params.match = toFtsQuery(tokens);
    params.exact = tokens.join(' ');
    params.prefix = `${tokens.join(' ')}%`;
    order = `(lower(a.title) = @exact) DESC, (lower(a.title) LIKE @prefix) DESC, f.rank`;
  }

  const rows = db
    .prepare(
      `SELECT a.id, a.code, a.title, a.type, a.domain_id, a.subdomain_id, a.lifecycle, a.definition, a.status, ${select},
              EXISTS (SELECT 1 FROM saved s WHERE s.asset_id = a.id) AS saved
         FROM assets a ${join}
        WHERE ${where.join(' AND ')}
        ORDER BY ${order}
        LIMIT 1000`,
    )
    .all(params) as Array<{
    id: string;
    code: string;
    title: string;
    type: AssetType;
    domain_id: string;
    subdomain_id: string | null;
    lifecycle: string;
    definition: string;
    status: AssetStatus;
    excerpt: string | null;
    aliases: string | null;
    saved: number;
  }>;

  return rows.map((r) => {
    const item: AssetListItem = {
      id: r.id,
      code: r.code,
      title: r.title,
      type: r.type,
      domainId: r.domain_id,
      subdomainId: r.subdomain_id,
      lifecycle: JSON.parse(r.lifecycle) as LifecycleStage[],
      definition: r.definition,
      status: r.status,
      saved: Boolean(r.saved),
    };
    if (tokens.length) item.match = explainMatch(r.title, r.definition, r.aliases ? r.aliases.split('\u001f') : [], r.excerpt, tokens);
    return item;
  });
}

function explainMatch(title: string, summary: string, aliases: string[], excerpt: string | null, tokens: string[]): SearchMatch {
  if (fieldMatches(title, tokens)) return { field: 'title' };
  const alias = aliases.find((a) => fieldMatches(a, tokens));
  if (alias) return { field: 'alias', excerpt: highlight(alias, tokens) };
  if (fieldMatches(summary, tokens)) return { field: 'summary' };
  return { field: 'content', excerpt: excerpt ?? undefined };
}

export function getAsset(db: DB, id: string): AssetDetail {
  const a = db.prepare('SELECT * FROM assets WHERE id = ? AND deleted_at IS NULL').get(id) as AssetRow | undefined;
  if (!a) throw notFound('Entry');
  const aliases = db.prepare('SELECT alias AS term, type FROM asset_aliases WHERE asset_id = ? ORDER BY position').all(id) as Array<{ term: string; type: AliasType }>;
  const sourceRows = db
    .prepare(
      `SELECT s.*, x.note, x.section FROM asset_sources x JOIN sources s ON s.id = x.source_id WHERE x.asset_id = ? ORDER BY x.position`,
    )
    .all(id) as Array<{ id: string; code: string; title: string; authors: string; year: number | null; edition: string | null; publisher: string | null; url: string | null; note: string | null; section: string | null }>;

  const relRows = db
    .prepare(
      `SELECT r.id, r.type, r.note, 'out' AS direction, o.id AS oid, o.title, o.type AS otype, o.domain_id
         FROM relations r JOIN assets o ON o.id = r.to_id
        WHERE r.from_id = @id AND o.deleted_at IS NULL
       UNION ALL
       SELECT r.id, r.type, r.note, 'in' AS direction, o.id AS oid, o.title, o.type AS otype, o.domain_id
         FROM relations r JOIN assets o ON o.id = r.from_id
        WHERE r.to_id = @id AND o.deleted_at IS NULL`,
    )
    .all({ id }) as Array<{
    id: string;
    type: RelationType;
    note: string;
    direction: 'out' | 'in';
    oid: string;
    title: string;
    otype: AssetType;
    domain_id: string;
  }>;
  // Hierarchy (kind of, part of) before associative links; then alphabetical, for a stable, readable order.
  const rank = (t: RelationType) => (HIERARCHICAL_RELATIONS.has(t) ? 0 : 1);
  const related: RelatedAsset[] = relRows
    .map((r) => ({
      relationId: r.id,
      direction: r.direction,
      type: r.type,
      label: RELATION_LABEL[r.type][r.direction],
      note: r.note,
      asset: { id: r.oid, title: r.title, type: r.otype, domainId: r.domain_id },
    }))
    .sort((x, y) => rank(x.type) - rank(y.type) || x.asset.title.localeCompare(y.asset.title));

  const saved = Boolean(db.prepare('SELECT 1 FROM saved WHERE asset_id = ?').get(id));

  const subdomain = (a.subdomain_id
    ? db.prepare('SELECT id, code, domain_id AS domainId, name, position FROM subdomains WHERE id = ?').get(a.subdomain_id) ?? null
    : null) as AssetDetail['subdomain'];
  return {
    id: a.id,
    code: a.code,
    subdomain,
    title: a.title,
    type: a.type,
    domainId: a.domain_id,
    definition: a.definition,
    explanation: a.explanation,
    use: a.use_it,
    example: a.example,
    scopeNote: a.scope_note ?? undefined,
    watchOut: a.watch_out,
    aliases,
    authority: a.authority,
    roles: JSON.parse(a.roles) as RoleTag[],
    foundation: Boolean(a.foundation),
    lifecycle: JSON.parse(a.lifecycle) as LifecycleStage[],
    reviewed: a.reviewed ?? undefined,
    history: a.history ?? undefined,
    status: a.status,
    sources: sourceRows.map((s) => ({ sourceId: s.id, note: s.note ?? undefined, section: s.section ?? undefined })),
    origin: a.origin,
    createdAt: a.created_at,
    updatedAt: a.updated_at,
    saved,
    related,
    sourceDetails: sourceRows.map((s) => ({
      id: s.id,
      code: s.code,
      title: s.title,
      authors: s.authors,
      year: s.year ?? undefined,
      edition: s.edition ?? undefined,
      publisher: s.publisher ?? undefined,
      url: s.url ?? undefined,
      note: s.note ?? undefined,
      section: s.section ?? undefined,
      usageCount: 0,
    })),
  };
}
