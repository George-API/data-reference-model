// Domains, sources, and library-level metadata.
import type { DB } from './db.ts';
import { AppError, notFound } from './errors.ts';
import { now, slugify } from './assets.ts';
import type { Domain, Meta, ModelGraph, Source } from '../shared/schema.ts';

export function listDomains(db: DB): Domain[] {
  return db
    .prepare(
      `SELECT d.id, d.code, d.name, d.description, d.position,
              (SELECT count(*) FROM assets a WHERE a.deleted_at IS NULL AND a.domain_id = d.id) AS homeCount
         FROM domains d ORDER BY d.position`,
    )
    .all() as Domain[];
}

function assertDomainNameFree(db: DB, name: string, exceptId?: string) {
  if (db.prepare('SELECT 1 FROM domains WHERE lower(name) = lower(?) AND id IS NOT ?').get(name, exceptId ?? null)) {
    throw new AppError(409, `A domain named “${name}” already exists`, { name: 'Choose a distinct name' });
  }
}

export function createDomain(db: DB, input: { name: string; description: string }, id?: string): string {
  return db.transaction(() => {
    assertDomainNameFree(db, input.name);
    const taken = db.prepare('SELECT 1 FROM domains WHERE id = ?');
    let domainId = id ?? slugify(input.name);
    for (let n = 2; taken.get(domainId); n++) domainId = `${slugify(input.name)}-${n}`;
    const pos = (db.prepare('SELECT coalesce(max(position), -1) + 1 FROM domains').pluck().get() as number) ?? 0;
    db.prepare('INSERT INTO domains (id, name, description, position) VALUES (?, ?, ?, ?)').run(domainId, input.name, input.description, pos);
    return domainId;
  })();
}

// ---------- Sources ----------

type SourceRow = { id: string; code: string; title: string; authors: string; year: number | null; edition: string | null; kind: string | null; publisher: string | null; url: string | null; usageCount: number };
const toSource = (r: SourceRow): Source => ({
  id: r.id,
  code: r.code,
  title: r.title,
  authors: r.authors,
  year: r.year ?? undefined,
  edition: r.edition ?? undefined,
  kind: (r.kind ?? undefined) as Source['kind'],
  publisher: r.publisher ?? undefined,
  url: r.url ?? undefined,
  usageCount: r.usageCount,
});

export function listSources(db: DB): Source[] {
  return (
    db
      .prepare(
        // A citation counts once for the source it cites and once for the source whose definition it takes, when
        // that is another source. Counted in one grouped pass: an OR in a per-source subquery cannot use an index.
        `WITH live AS (SELECT x.source_id, x.defined_after FROM asset_sources x JOIN assets a ON a.id = x.asset_id WHERE a.deleted_at IS NULL),
              uses AS (SELECT source_id AS id FROM live
                       UNION ALL SELECT defined_after FROM live WHERE defined_after IS NOT NULL AND defined_after <> source_id)
         SELECT s.*, coalesce(u.n, 0) AS usageCount
           FROM sources s LEFT JOIN (SELECT id, count(*) AS n FROM uses GROUP BY id) u ON u.id = s.id
          ORDER BY lower(s.authors), s.year`,
      )
      .all() as SourceRow[]
  ).map(toSource);
}

interface SourceData {
  title: string;
  authors: string;
  year?: number;
  edition?: string;
  kind?: Source['kind'];
  publisher?: string;
  url?: string;
}

export function createSource(db: DB, s: SourceData, opts: { id?: string; at?: string } = {}): string {
  return db.transaction(() => {
    const firstAuthor = s.authors.split(/[,&;]| and /)[0] ?? s.authors;
    const lastName = firstAuthor.trim().split(/\s+/).at(-1) ?? 'source';
    const base = slugify(`${lastName} ${s.year ?? ''} ${s.title.split(/\s+/).slice(0, 3).join(' ')}`);
    const taken = db.prepare('SELECT 1 FROM sources WHERE id = ?');
    let id = opts.id ?? base;
    for (let n = 2; taken.get(id); n++) id = `${base}-${n}`;
    const at = opts.at ?? now();
    db.prepare('INSERT INTO sources (id, title, authors, year, edition, kind, publisher, url, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(
      id,
      s.title,
      s.authors,
      s.year ?? null,
      s.edition ?? null,
      s.kind ?? null,
      s.publisher ?? null,
      s.url ?? null,
      at,
      at,
    );
    return id;
  })();
}

export function updateSource(db: DB, id: string, s: SourceData): void {
  const r = db
    .prepare('UPDATE sources SET title = ?, authors = ?, year = ?, edition = ?, kind = ?, publisher = ?, url = ?, updated_at = ? WHERE id = ?')
    .run(s.title, s.authors, s.year ?? null, s.edition ?? null, s.kind ?? null, s.publisher ?? null, s.url ?? null, now(), id);
  if (r.changes === 0) throw notFound('Source');
}

export function getMeta(db: DB): Meta {
  const count = (sql: string) => db.prepare(sql).pluck().get() as number;
  return {
    domains: listDomains(db),
    counts: {
      all: count('SELECT count(*) FROM assets WHERE deleted_at IS NULL'),
      saved: count('SELECT count(*) FROM saved s JOIN assets a ON a.id = s.asset_id WHERE a.deleted_at IS NULL'),
      recent: count('SELECT count(*) FROM recent r JOIN assets a ON a.id = r.asset_id WHERE a.deleted_at IS NULL'),
    },
  };
}

/** Library-wide structure for the Model view: entity counts plus the entry/relation graph. */
export function getModel(db: DB): ModelGraph {
  const count = (sql: string) => db.prepare(sql).pluck().get() as number;
  const live = 'deleted_at IS NULL';
  return {
    counts: {
      domains: count('SELECT count(*) FROM domains'),
      entries: count(`SELECT count(*) FROM assets WHERE ${live}`),
      aliases: count(`SELECT count(*) FROM asset_aliases x JOIN assets a ON a.id = x.asset_id WHERE a.${live}`),
      relations: count(`SELECT count(*) FROM relations r JOIN assets f ON f.id = r.from_id JOIN assets t ON t.id = r.to_id WHERE f.${live} AND t.${live}`),
      sources: count('SELECT count(*) FROM sources'),
      citations: count(`SELECT count(*) FROM asset_sources x JOIN assets a ON a.id = x.asset_id WHERE a.${live}`),
      saved: count('SELECT count(*) FROM saved'),
      paths: count('SELECT count(*) FROM paths'),
      subdomains: count('SELECT count(*) FROM subdomains'),
      pathSteps: count('SELECT count(*) FROM path_steps'),
      recent: count('SELECT count(*) FROM recent'),
    },
    entries: (
      db
        .prepare(
          `SELECT id, code, title, type, domain_id AS domainId, subdomain_id AS subdomainId, lifecycle, authority, definition, roles, foundation, reviewed, status
             FROM assets WHERE ${live} ORDER BY lower(title)`,
        )
        .all() as Array<Omit<ModelGraph['entries'][number], 'lifecycle' | 'roles' | 'foundation'> & { lifecycle: string; roles: string; foundation: number }>
    ).map((e) => ({
      ...e,
      lifecycle: JSON.parse(e.lifecycle) as ModelGraph['entries'][number]['lifecycle'],
      roles: JSON.parse(e.roles) as ModelGraph['entries'][number]['roles'],
      foundation: Boolean(e.foundation),
    })),
    relations: db
      .prepare(
        `SELECT r.id, r.code, r.from_id AS fromId, r.to_id AS toId, r.type, r.note
           FROM relations r JOIN assets f ON f.id = r.from_id JOIN assets t ON t.id = r.to_id
          WHERE f.${live} AND t.${live} ORDER BY r.id`,
      )
      .all() as ModelGraph['relations'],
    subdomains: db.prepare('SELECT s.id, s.code, s.domain_id AS domainId, s.name, s.position FROM subdomains s JOIN domains d ON d.id = s.domain_id ORDER BY d.position, s.position').all() as ModelGraph['subdomains'],
  };
}
