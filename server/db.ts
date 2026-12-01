import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';

export type DB = Database.Database;

/**
 * Ensure every record kind has a code column, unique index, sequence entry, and insert trigger.
 * Inspects what exists and adds only what is missing, so it is safe on any library.
 */
export function completeRecordCodes(db: DB): void {
  const kinds: Array<[table: string, prefix: string, order: string]> = [
    ['domains', 'DOM', 'position'],
    ['assets', 'ENT', 'rowid'],
    ['relations', 'REL', 'rowid'],
    ['sources', 'SRC', 'rowid'],
    ['practice_items', 'PRC', 'position'],
    ['paths', 'PTH', 'position'],
  ];
  db.exec('CREATE TABLE IF NOT EXISTS code_seq (prefix TEXT PRIMARY KEY, last INTEGER NOT NULL)');
  for (const [t, p, order] of kinds) {
    // Tables a later migration dropped (practice_items) have nothing to number.
    if (!db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?").get(t)) continue;
    const hasCode = (db.prepare(`PRAGMA table_info(${t})`).all() as Array<{ name: string }>).some((c) => c.name === 'code');
    if (!hasCode) {
      db.exec(`ALTER TABLE ${t} ADD COLUMN code TEXT`);
      db.exec(`UPDATE ${t} SET code = '${p}-' || printf('%03d', (SELECT count(*) FROM ${t} b WHERE b.${order} <= ${t}.${order}))`);
    }
    db.exec(`CREATE UNIQUE INDEX IF NOT EXISTS ${t}_code ON ${t}(code)`);
    db.prepare(`INSERT OR IGNORE INTO code_seq (prefix, last) VALUES (?, (SELECT coalesce(max(CAST(substr(code, 5) AS INTEGER)), 0) FROM ${t}))`).run(p);
    db.exec(`DROP TRIGGER IF EXISTS ${t}_code_assign`);
    db.exec(`CREATE TRIGGER IF NOT EXISTS ${t}_code AFTER INSERT ON ${t} WHEN NEW.code IS NULL BEGIN
      UPDATE code_seq SET last = last + 1 WHERE prefix = '${p}';
      UPDATE ${t} SET code = '${p}-' || printf('%03d', (SELECT last FROM code_seq WHERE prefix = '${p}')) WHERE rowid = NEW.rowid;
    END`);
  }
}

/**
 * Versioned, append-only migrations. Never edit a shipped migration; add a new one.
 * The FTS table is derived data and can always be rebuilt from canonical tables.
 */
/**
 * `foreignKeysOff` runs a migration with foreign-key enforcement suspended, for table rebuilds (SQLite cannot
 * alter a CHECK constraint in place). The migration must leave every reference valid: it is verified before commit.
 */
const MIGRATIONS: Array<{ version: number; name: string; sql?: string; run?: (db: DB) => void; foreignKeysOff?: boolean }> = [
  {
    version: 1,
    name: 'initial schema',
    sql: `
CREATE TABLE domains (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL
);
CREATE UNIQUE INDEX domains_name_unique ON domains(lower(name));

CREATE TABLE assets (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('concept','pattern','framework','technique')),
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  what TEXT NOT NULL,
  spot TEXT NOT NULL,
  use_it TEXT NOT NULL,
  transfer TEXT NOT NULL,
  watch_out TEXT NOT NULL,
  depth TEXT,
  evidence TEXT NOT NULL CHECK (evidence IN ('established','formal','mixed','practice')),
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft','published')),
  origin TEXT NOT NULL CHECK (origin IN ('starter','user')),
  domain_id TEXT NOT NULL REFERENCES domains(id) ON DELETE RESTRICT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT
);
CREATE UNIQUE INDEX assets_title_unique ON assets(lower(title)) WHERE deleted_at IS NULL;
CREATE INDEX assets_domain ON assets(domain_id);

CREATE TABLE asset_aliases (
  asset_id TEXT NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
  alias TEXT NOT NULL,
  position INTEGER NOT NULL,
  PRIMARY KEY (asset_id, alias)
);

-- Secondary domain associations only; the primary domain lives on assets.domain_id.
CREATE TABLE asset_domains (
  asset_id TEXT NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
  domain_id TEXT NOT NULL REFERENCES domains(id) ON DELETE RESTRICT,
  PRIMARY KEY (asset_id, domain_id)
);

CREATE TABLE sources (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  authors TEXT NOT NULL,
  year INTEGER,
  publisher TEXT,
  url TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE asset_sources (
  asset_id TEXT NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
  source_id TEXT NOT NULL REFERENCES sources(id) ON DELETE RESTRICT,
  note TEXT,
  position INTEGER NOT NULL,
  PRIMARY KEY (asset_id, source_id)
);

CREATE TABLE relations (
  id TEXT PRIMARY KEY,
  from_id TEXT NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
  to_id TEXT NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('builds_on','prerequisite_for','applies_to','similar_mechanism','contrasts_with')),
  basis TEXT NOT NULL CHECK (basis IN ('direct','analogy')),
  note TEXT NOT NULL,
  origin TEXT NOT NULL CHECK (origin IN ('starter','user')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (from_id <> to_id),
  UNIQUE (from_id, to_id, type)
);
CREATE INDEX relations_to ON relations(to_id);

CREATE TABLE practice_items (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  scenario TEXT NOT NULL,
  question TEXT NOT NULL,
  options_json TEXT NOT NULL,
  takeaway TEXT NOT NULL,
  position INTEGER NOT NULL
);
CREATE TABLE practice_assets (
  item_id TEXT NOT NULL REFERENCES practice_items(id) ON DELETE CASCADE,
  asset_id TEXT NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  PRIMARY KEY (item_id, asset_id)
);
CREATE INDEX practice_assets_asset ON practice_assets(asset_id);

-- Personal state, kept apart from canonical content.
CREATE TABLE saved (
  asset_id TEXT PRIMARY KEY REFERENCES assets(id) ON DELETE CASCADE,
  saved_at TEXT NOT NULL
);
CREATE TABLE recent (
  asset_id TEXT PRIMARY KEY REFERENCES assets(id) ON DELETE CASCADE,
  viewed_at TEXT NOT NULL
);
CREATE TABLE practice_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_id TEXT NOT NULL REFERENCES practice_items(id) ON DELETE CASCADE,
  option_id TEXT NOT NULL,
  correct INTEGER NOT NULL CHECK (correct IN (0,1)),
  created_at TEXT NOT NULL
);
CREATE INDEX practice_attempts_item ON practice_attempts(item_id, created_at);

-- Derived search index (rebuildable).
CREATE VIRTUAL TABLE assets_fts USING fts5(
  asset_id UNINDEXED, title, aliases, summary, body,
  tokenize = 'unicode61 remove_diacritics 2'
);

CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
`,
  },
  {
    version: 2,
    name: 'learning paths and personal understanding',
    sql: `
CREATE TABLE paths (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  position INTEGER NOT NULL
);
CREATE TABLE path_steps (
  path_id TEXT NOT NULL REFERENCES paths(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  asset_id TEXT NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
  note TEXT NOT NULL,
  PRIMARY KEY (path_id, position)
);
CREATE INDEX path_steps_asset ON path_steps(asset_id);

-- Personal state: how well you understand an entry. Absence means "new".
CREATE TABLE understanding (
  asset_id TEXT PRIMARY KEY REFERENCES assets(id) ON DELETE CASCADE,
  state TEXT NOT NULL CHECK (state IN ('learning','known')),
  updated_at TEXT NOT NULL
);
`,
  },
  {
    version: 3,
    name: 'record codes',
    sql: `
-- Permanent record codes (DOM-001, ENT-001, ...). A sequence per kind guarantees a code is
-- never reused, even after a hard delete. Slug IDs remain the internal keys.
CREATE TABLE code_seq (prefix TEXT PRIMARY KEY, last INTEGER NOT NULL);
ALTER TABLE domains ADD COLUMN code TEXT;
UPDATE domains SET code = 'DOM-' || printf('%03d', (SELECT count(*) FROM domains b WHERE b.position <= domains.position));
CREATE UNIQUE INDEX domains_code ON domains(code);
INSERT INTO code_seq (prefix, last) VALUES ('DOM', (SELECT count(*) FROM domains));
CREATE TRIGGER domains_code AFTER INSERT ON domains WHEN NEW.code IS NULL BEGIN
  UPDATE code_seq SET last = last + 1 WHERE prefix = 'DOM';
  UPDATE domains SET code = 'DOM-' || printf('%03d', (SELECT last FROM code_seq WHERE prefix = 'DOM')) WHERE rowid = NEW.rowid;
END;
ALTER TABLE assets ADD COLUMN code TEXT;
UPDATE assets SET code = 'ENT-' || printf('%03d', (SELECT count(*) FROM assets b WHERE b.rowid <= assets.rowid));
CREATE UNIQUE INDEX assets_code ON assets(code);
INSERT INTO code_seq (prefix, last) VALUES ('ENT', (SELECT count(*) FROM assets));
CREATE TRIGGER assets_code AFTER INSERT ON assets WHEN NEW.code IS NULL BEGIN
  UPDATE code_seq SET last = last + 1 WHERE prefix = 'ENT';
  UPDATE assets SET code = 'ENT-' || printf('%03d', (SELECT last FROM code_seq WHERE prefix = 'ENT')) WHERE rowid = NEW.rowid;
END;
ALTER TABLE relations ADD COLUMN code TEXT;
UPDATE relations SET code = 'REL-' || printf('%03d', (SELECT count(*) FROM relations b WHERE b.rowid <= relations.rowid));
CREATE UNIQUE INDEX relations_code ON relations(code);
INSERT INTO code_seq (prefix, last) VALUES ('REL', (SELECT count(*) FROM relations));
CREATE TRIGGER relations_code AFTER INSERT ON relations WHEN NEW.code IS NULL BEGIN
  UPDATE code_seq SET last = last + 1 WHERE prefix = 'REL';
  UPDATE relations SET code = 'REL-' || printf('%03d', (SELECT last FROM code_seq WHERE prefix = 'REL')) WHERE rowid = NEW.rowid;
END;
ALTER TABLE sources ADD COLUMN code TEXT;
UPDATE sources SET code = 'SRC-' || printf('%03d', (SELECT count(*) FROM sources b WHERE b.rowid <= sources.rowid));
CREATE UNIQUE INDEX sources_code ON sources(code);
INSERT INTO code_seq (prefix, last) VALUES ('SRC', (SELECT count(*) FROM sources));
CREATE TRIGGER sources_code AFTER INSERT ON sources WHEN NEW.code IS NULL BEGIN
  UPDATE code_seq SET last = last + 1 WHERE prefix = 'SRC';
  UPDATE sources SET code = 'SRC-' || printf('%03d', (SELECT last FROM code_seq WHERE prefix = 'SRC')) WHERE rowid = NEW.rowid;
END;
ALTER TABLE practice_items ADD COLUMN code TEXT;
UPDATE practice_items SET code = 'PRC-' || printf('%03d', (SELECT count(*) FROM practice_items b WHERE b.position <= practice_items.position));
CREATE UNIQUE INDEX practice_items_code ON practice_items(code);
INSERT INTO code_seq (prefix, last) VALUES ('PRC', (SELECT count(*) FROM practice_items));
CREATE TRIGGER practice_items_code AFTER INSERT ON practice_items WHEN NEW.code IS NULL BEGIN
  UPDATE code_seq SET last = last + 1 WHERE prefix = 'PRC';
  UPDATE practice_items SET code = 'PRC-' || printf('%03d', (SELECT last FROM code_seq WHERE prefix = 'PRC')) WHERE rowid = NEW.rowid;
END;
ALTER TABLE paths ADD COLUMN code TEXT;
UPDATE paths SET code = 'PTH-' || printf('%03d', (SELECT count(*) FROM paths b WHERE b.position <= paths.position));
CREATE UNIQUE INDEX paths_code ON paths(code);
INSERT INTO code_seq (prefix, last) VALUES ('PTH', (SELECT count(*) FROM paths));
CREATE TRIGGER paths_code AFTER INSERT ON paths WHEN NEW.code IS NULL BEGIN
  UPDATE code_seq SET last = last + 1 WHERE prefix = 'PTH';
  UPDATE paths SET code = 'PTH-' || printf('%03d', (SELECT last FROM code_seq WHERE prefix = 'PTH')) WHERE rowid = NEW.rowid;
END;
`,
  },
  {
    version: 4,
    name: 'complete record codes on every kind',
    // Libraries that applied an early version of migration 3 have codes only on domains, entries,
    // and paths. This inspects what exists and adds only what is missing, so it is safe everywhere.
    run: (db) => completeRecordCodes(db),
  },
  {
    version: 5,
    name: 'sub-domains',
    sql: `
CREATE TABLE subdomains (
  id TEXT PRIMARY KEY,
  domain_id TEXT NOT NULL REFERENCES domains(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  position INTEGER NOT NULL,
  code TEXT UNIQUE
);
CREATE INDEX subdomains_domain ON subdomains(domain_id);
ALTER TABLE assets ADD COLUMN subdomain_id TEXT REFERENCES subdomains(id) ON DELETE SET NULL;
INSERT OR IGNORE INTO code_seq (prefix, last) VALUES ('SUB', 0);
CREATE TRIGGER subdomains_code AFTER INSERT ON subdomains WHEN NEW.code IS NULL BEGIN
  UPDATE code_seq SET last = last + 1 WHERE prefix = 'SUB';
  UPDATE subdomains SET code = 'SUB-' || printf('%03d', (SELECT last FROM code_seq WHERE prefix = 'SUB')) WHERE rowid = NEW.rowid;
END;
`,
  },
  {
    version: 6,
    name: 'purposes',
    sql: `
CREATE TABLE purposes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  question TEXT NOT NULL,
  position INTEGER NOT NULL,
  code TEXT UNIQUE
);
ALTER TABLE assets ADD COLUMN purpose_id TEXT REFERENCES purposes(id) ON DELETE SET NULL;
INSERT OR IGNORE INTO code_seq (prefix, last) VALUES ('PUR', 0);
CREATE TRIGGER purposes_code AFTER INSERT ON purposes WHEN NEW.code IS NULL BEGIN
  UPDATE code_seq SET last = last + 1 WHERE prefix = 'PUR';
  UPDATE purposes SET code = 'PUR-' || printf('%03d', (SELECT last FROM code_seq WHERE prefix = 'PUR')) WHERE rowid = NEW.rowid;
END;
`,
  },
  {
    version: 7,
    name: 'remove personal understanding',
    sql: `DROP TABLE IF EXISTS understanding;`,
  },
  {
    version: 8,
    name: 'remove practice',
    sql: `DROP TABLE IF EXISTS practice_attempts;
DROP TABLE IF EXISTS practice_assets;
DROP TABLE IF EXISTS practice_items;
DELETE FROM code_seq WHERE prefix = 'PRC';`,
  },
  {
    version: 9,
    name: 'card lines',
    sql: `ALTER TABLE assets ADD COLUMN card_when TEXT;
ALTER TABLE assets ADD COLUMN card_how TEXT;`,
  },
  {
    version: 10,
    name: 'index citations by source',
    sql: `CREATE INDEX IF NOT EXISTS asset_sources_source ON asset_sources(source_id);`,
  },  {
    version: 11,
    name: 'entry shape of the information model 1.0',
    // docs/MODEL.md §3 to §5: kind, authority, typed aliases, roles, lifecycle, reviewed, source sections, and the
    // seven relation types. One home per entry, so secondary domains go; lifecycle replaces purposes.
    // Old values map forward: pattern -> design, framework -> practice; formal -> standard, mixed or practice ->
    // emerging; builds_on and prerequisite_for -> requires (prerequisite_for reversed), applies_to -> implements,
    // similar_mechanism -> related_to. Old body fields map to the nearest new one; facets start empty and the
    // starter sync fills them for starter entries.
    foreignKeysOff: true,
    sql: `
CREATE TABLE assets_v11 (
  id TEXT PRIMARY KEY,
  code TEXT,
  type TEXT NOT NULL CHECK (type IN ('practice','technique','design','concept')),
  title TEXT NOT NULL,
  definition TEXT NOT NULL,
  explanation TEXT NOT NULL,
  use_it TEXT NOT NULL,
  example TEXT NOT NULL,
  scope_note TEXT,
  watch_out TEXT NOT NULL,
  authority TEXT NOT NULL CHECK (authority IN ('standard','established','emerging')),
  roles TEXT NOT NULL DEFAULT '[]',
  foundation INTEGER NOT NULL DEFAULT 0 CHECK (foundation IN (0,1)),
  lifecycle TEXT NOT NULL DEFAULT '[]',
  reviewed TEXT,
  history TEXT,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft','published')),
  origin TEXT NOT NULL CHECK (origin IN ('starter','user')),
  domain_id TEXT NOT NULL REFERENCES domains(id) ON DELETE RESTRICT,
  subdomain_id TEXT REFERENCES subdomains(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT
);
INSERT INTO assets_v11 (id, code, type, title, definition, explanation, use_it, example, watch_out, authority, status, origin, domain_id, subdomain_id, created_at, updated_at, deleted_at)
  SELECT id, code,
         CASE type WHEN 'pattern' THEN 'design' WHEN 'framework' THEN 'practice' ELSE type END,
         title, summary, what, use_it, spot, watch_out,
         CASE evidence WHEN 'formal' THEN 'standard' WHEN 'established' THEN 'established' ELSE 'emerging' END,
         status, origin, domain_id, subdomain_id, created_at, updated_at, deleted_at
    FROM assets;
DROP TABLE assets;
ALTER TABLE assets_v11 RENAME TO assets;
CREATE UNIQUE INDEX assets_title_unique ON assets(lower(title)) WHERE deleted_at IS NULL;
CREATE INDEX assets_domain ON assets(domain_id);
CREATE UNIQUE INDEX assets_code ON assets(code);
CREATE TRIGGER assets_code AFTER INSERT ON assets WHEN NEW.code IS NULL BEGIN
  UPDATE code_seq SET last = last + 1 WHERE prefix = 'ENT';
  UPDATE assets SET code = 'ENT-' || printf('%03d', (SELECT last FROM code_seq WHERE prefix = 'ENT')) WHERE rowid = NEW.rowid;
END;

CREATE TABLE relations_v11 (
  id TEXT PRIMARY KEY,
  code TEXT,
  from_id TEXT NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
  to_id TEXT NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('kind_of','part_of','requires','implements','contrasts_with','confused_with','related_to')),
  note TEXT NOT NULL,
  origin TEXT NOT NULL CHECK (origin IN ('starter','user')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (from_id <> to_id),
  UNIQUE (from_id, to_id, type)
);
-- Starter links take the id scheme of the starter content (from--type--to), so the next starter sync
-- recognises them instead of retiring them and failing to re-add a duplicate.
INSERT OR IGNORE INTO relations_v11 (id, code, from_id, to_id, type, note, origin, created_at, updated_at)
  SELECT CASE origin WHEN 'starter' THEN f || '--' || t || '--' || o ELSE id END, code, f, o, t, note, origin, created_at, updated_at
    FROM (SELECT id, code, note, origin, created_at, updated_at,
                 CASE type WHEN 'prerequisite_for' THEN to_id ELSE from_id END AS f,
                 CASE type WHEN 'prerequisite_for' THEN from_id ELSE to_id END AS o,
                 CASE type WHEN 'builds_on' THEN 'requires' WHEN 'prerequisite_for' THEN 'requires' WHEN 'applies_to' THEN 'implements'
                           WHEN 'similar_mechanism' THEN 'related_to' ELSE 'contrasts_with' END AS t
            FROM relations);
DROP TABLE relations;
ALTER TABLE relations_v11 RENAME TO relations;
CREATE INDEX relations_to ON relations(to_id);
CREATE UNIQUE INDEX relations_code ON relations(code);
CREATE TRIGGER relations_code AFTER INSERT ON relations WHEN NEW.code IS NULL BEGIN
  UPDATE code_seq SET last = last + 1 WHERE prefix = 'REL';
  UPDATE relations SET code = 'REL-' || printf('%03d', (SELECT last FROM code_seq WHERE prefix = 'REL')) WHERE rowid = NEW.rowid;
END;

ALTER TABLE asset_aliases ADD COLUMN type TEXT NOT NULL DEFAULT 'synonym' CHECK (type IN ('synonym','abbreviation','vendor','role','deprecated','variant'));
ALTER TABLE asset_sources ADD COLUMN section TEXT;
DROP TABLE asset_domains;
DROP TABLE purposes;
DELETE FROM code_seq WHERE prefix = 'PUR';

DELETE FROM assets_fts;
INSERT INTO assets_fts (asset_id, title, aliases, summary, body)
  SELECT a.id, a.title,
         coalesce((SELECT group_concat(x.alias, ' · ') FROM asset_aliases x WHERE x.asset_id = a.id), ''),
         a.definition,
         a.explanation || char(10) || a.use_it || char(10) || a.example || char(10) || a.watch_out
    FROM assets a WHERE a.deleted_at IS NULL;
-- The next boot re-adopts the framework and the starter content in the new shape.
DELETE FROM meta WHERE key IN ('framework', 'starter');
`,
  },
  {
    version: 12,
    name: 'source editions',
    // STANDARD.md S3: a source records the edition read; the section stays on the citation.
    sql: `ALTER TABLE sources ADD COLUMN edition TEXT;
DELETE FROM meta WHERE key = 'starter';`,
  },
  {
    version: 13,
    name: 'defining sources',
    // MODEL.md §3.4: a citation records whether its source defines the concept and whose definition it takes;
    // a source records its kind. Together they decide the authority level an entry can carry (gate A1).
    sql: `ALTER TABLE sources ADD COLUMN kind TEXT;
ALTER TABLE asset_sources ADD COLUMN defines INTEGER NOT NULL DEFAULT 0;
ALTER TABLE asset_sources ADD COLUMN defined_after TEXT;
DELETE FROM meta WHERE key = 'starter';`,
  },
];

/** Apply every pending migration, or only those up to `upTo` (tests rebuild old libraries this way). */
export function migrate(db: DB, upTo = Infinity): void {
  db.exec(`CREATE TABLE IF NOT EXISTS schema_migrations (
    version INTEGER PRIMARY KEY, name TEXT NOT NULL, applied_at TEXT NOT NULL)`);
  const current = (db.prepare('SELECT max(version) v FROM schema_migrations').get() as { v: number | null }).v ?? 0;
  for (const m of MIGRATIONS) {
    if (m.version <= current || m.version > upTo) continue;
    // PRAGMA foreign_keys is a no-op inside a transaction, so it is switched outside and restored after.
    const enforced = Boolean(db.pragma('foreign_keys', { simple: true }));
    if (m.foreignKeysOff && enforced) db.pragma('foreign_keys = OFF');
    try {
      db.transaction(() => {
        if (m.sql) db.exec(m.sql);
        m.run?.(db);
        if (m.foreignKeysOff) {
          const broken = db.pragma('foreign_key_check') as unknown[];
          if (broken.length) throw new Error(`Migration ${m.version} left ${broken.length} broken foreign key reference(s)`);
        }
        db.prepare('INSERT INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?)').run(
          m.version,
          m.name,
          new Date().toISOString(),
        );
      })();
    } finally {
      if (m.foreignKeysOff && enforced) db.pragma('foreign_keys = ON');
    }
  }
}

export function openDatabase(file: string): DB {
  if (file !== ':memory:') fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new Database(file);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  db.pragma('busy_timeout = 3000');
  migrate(db);
  return db;
}

/** Daily snapshot via VACUUM INTO; keeps the newest `keep` backups. */
export function backupDaily(db: DB, file: string, keep = 7): string | null {
  if (file === ':memory:') return null;
  const dir = path.join(path.dirname(file), 'backups');
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, `drm-${new Date().toISOString().slice(0, 10)}.db`);
  if (fs.existsSync(target)) return null;
  db.prepare('VACUUM INTO ?').run(target);
  const old = fs
    .readdirSync(dir)
    .filter((f) => /^drm-\d{4}-\d{2}-\d{2}\.db$/.test(f))
    .sort()
    .slice(0, -keep);
  for (const f of old) fs.rmSync(path.join(dir, f));
  return target;
}
