import { useLayoutEffect, useRef, useState } from 'react';
import { useQuery } from '../lib/api.ts';
import { libraryHref } from '../lib/router.ts';
import { FRAMEWORK } from '../../shared/framework.ts';
import { Link, useMeta } from '../components/ui.tsx';
import { ASSET_TYPE_LABEL, RELATION_LABEL, type ModelGraph, type PathSummary, type Source } from '../../shared/vocab.ts';

/*
 * Data model: the real schema of the library, drawn as an entity-relationship diagram with live
 * row counts, and an entity inspector with every field and real sample records.
 * Field lists mirror server/db.ts migrations; keep them in step when the schema changes.
 */

type Key = 'PK' | 'FK' | 'UQ' | '';
type Field = [name: string, type: string, key: Key, meaning: string];
type EntityId = 'domain' | 'subdomain' | 'purpose' | 'entry' | 'relation' | 'source' | 'path' | 'saved' | 'recent';
type Counts = ModelGraph['counts'];

interface Entity {
  id: EntityId;
  name: string;
  table: string;
  prefix?: string;
  group: 'content' | 'personal';
  count: (c: Counts) => number;
  summary: string;
  fields: Field[];
  /** Link tables owned by this entity: name, table, rows, meaning. */
  links?: Array<[string, string, (c: Counts) => number, string]>;
}

const ENTITIES: Entity[] = [
  {
    id: 'domain', name: 'Domain', table: 'domains', prefix: 'DOM', group: 'content', count: (c) => c.domains,
    summary: 'A field of knowledge. Each domain is home to many entries and contains its sub-domains.',
    fields: [
      ['id', 'text', 'PK', 'Stable slug used in URLs'],
      ['code', 'text', 'UQ', 'Permanent record code, e.g. DOM-001'],
      ['name', 'text', '', 'One-word name'],
      ['description', 'text', '', 'What the domain covers'],
      ['position', 'integer', '', 'Display order'],
    ],
  },
  {
    id: 'subdomain', name: 'Sub-domain', table: 'subdomains', prefix: 'SUB', group: 'content', count: (c) => c.subdomains,
    summary: 'A finer grouping inside one domain. Each entry sits in at most one, always within its home domain.',
    fields: [
      ['id', 'text', 'PK', 'Stable slug'],
      ['code', 'text', 'UQ', 'Permanent record code, e.g. SUB-004'],
      ['domain_id', 'text', 'FK', 'Parent domain → Domain'],
      ['name', 'text', '', 'Sub-domain name'],
      ['position', 'integer', '', 'Order within the domain'],
    ],
  },
  {
    id: 'purpose', name: 'Purpose', table: 'purposes', prefix: 'PUR', group: 'content', count: (c) => c.purposes,
    summary: 'The job an entry helps with, such as making a decision or weighing evidence, independent of its domain.',
    fields: [
      ['id', 'text', 'PK', 'Stable slug'],
      ['code', 'text', 'UQ', 'Permanent record code, e.g. PUR-002'],
      ['name', 'text', '', 'Purpose name'],
      ['question', 'text', '', 'The question it helps answer'],
      ['position', 'integer', '', 'Display order'],
    ],
  },
  {
    id: 'entry', name: 'Entry', table: 'assets', prefix: 'ENT', group: 'content', count: (c) => c.entries,
    summary: 'One idea, written as a fixed card: what it is, how to spot it, how to use it, where it transfers, and what to watch out for.',
    fields: [
      ['id', 'text', 'PK', 'Stable slug used in URLs'],
      ['code', 'text', 'UQ', 'Permanent record code, e.g. ENT-042'],
      ['title', 'text', '', 'Unique among live entries'],
      ['type', 'enum', '', 'concept · pattern · framework · technique'],
      ['domain_id', 'text', 'FK', 'Home domain → Domain'],
      ['subdomain_id', 'text', 'FK', 'Sub-domain → Sub-domain (same domain)'],
      ['purpose_id', 'text', 'FK', 'Purpose → Purpose'],
      ['summary', 'text', '', 'One sentence'],
      ['what · spot · use_it · transfer · watch_out', 'text', '', 'The five card sections'],
      ['depth', 'text', '', 'Optional deeper notes'],
      ['evidence', 'enum', '', 'established · formal · mixed · practice'],
      ['status', 'enum', '', 'draft · published'],
      ['origin', 'enum', '', 'starter · user'],
      ['created_at · updated_at', 'timestamp', '', 'Unedited starter entries have equal times'],
      ['deleted_at', 'timestamp', '', 'Soft delete; undo restores it'],
    ],
    links: [
      ['Aliases', 'asset_aliases', (c) => c.aliases, 'Other names an entry goes by'],
      ['Also in', 'asset_domains', (c) => c.alsoIn, 'Secondary domains (many to many)'],
    ],
  },
  {
    id: 'relation', name: 'Connection', table: 'relations', prefix: 'REL', group: 'content', count: (c) => c.relations,
    summary: 'A typed, explained link between two entries. Every connection says why it matters.',
    fields: [
      ['id', 'text', 'PK', 'Internal key'],
      ['code', 'text', 'UQ', 'Permanent record code, e.g. REL-118'],
      ['from_id', 'text', 'FK', 'Source entry → Entry'],
      ['to_id', 'text', 'FK', 'Target entry → Entry'],
      ['type', 'enum', '', 'builds on · prerequisite for · applies to · similar mechanism · contrasts with'],
      ['basis', 'enum', '', 'direct (same mechanism) · analogy (helpful parallel)'],
      ['note', 'text', '', 'Why the connection matters'],
      ['origin', 'enum', '', 'starter · user'],
    ],
  },
  {
    id: 'source', name: 'Source', table: 'sources', prefix: 'SRC', group: 'content', count: (c) => c.sources,
    summary: 'A cited work. Entries cite sources as evidence; a cited source cannot be deleted.',
    fields: [
      ['id', 'text', 'PK', 'Stable slug, e.g. kahneman-2011'],
      ['code', 'text', 'UQ', 'Permanent record code, e.g. SRC-010'],
      ['title', 'text', '', 'Title of the work'],
      ['authors', 'text', '', 'Author list'],
      ['year', 'integer', '', 'Publication year'],
      ['publisher', 'text', '', 'Publisher or journal'],
      ['url', 'text', '', 'Optional link'],
    ],
    links: [['Citations', 'asset_sources', (c) => c.citations, 'Which entries cite which sources, with an optional note']],
  },
  {
    id: 'path', name: 'Path', table: 'paths', prefix: 'PTH', group: 'content', count: (c) => c.paths,
    summary: 'An ordered route through entries that builds one mental model, each step with a note on what it adds.',
    fields: [
      ['id', 'text', 'PK', 'Stable slug'],
      ['code', 'text', 'UQ', 'Permanent record code, e.g. PTH-001'],
      ['title', 'text', '', 'Path name'],
      ['summary', 'text', '', 'The mental model it builds'],
      ['position', 'integer', '', 'Display order'],
    ],
    links: [['Path steps', 'path_steps', (c) => c.pathSteps, 'Ordered steps: path, position, entry, and why it comes next']],
  },
  {
    id: 'saved', name: 'Saved', table: 'saved', group: 'personal', count: (c) => c.saved,
    summary: 'Entries you bookmarked.',
    fields: [
      ['asset_id', 'text', 'PK', 'The entry → Entry'],
      ['saved_at', 'timestamp', '', 'When you saved it'],
    ],
  },
  {
    id: 'recent', name: 'Recent', table: 'recent', group: 'personal', count: (c) => c.recent,
    summary: 'Entries you viewed lately, capped at 30.',
    fields: [
      ['asset_id', 'text', 'PK', 'The entry → Entry'],
      ['viewed_at', 'timestamp', '', 'Strictly increasing, so order is stable'],
    ],
  },
];

/** Relationships drawn on the diagram: from, to, meaning, cardinality. */
const RELATIONSHIPS: Array<[from: EntityId, to: EntityId, label: string, card: string]> = [
  ['domain', 'entry', 'home of', '1 : n'],
  ['subdomain', 'entry', 'groups', '1 : n'],
  ['entry', 'purpose', 'serves', 'n : 1'],
  ['source', 'entry', 'cited by', 'n : m'],
  ['entry', 'relation', 'linked by', '1 : n ×2'],
  ['entry', 'path', 'step of', 'n : m'],
];

const byId = new Map(ENTITIES.map((e) => [e.id, e]));

export function DataModel({ graph, entity, select }: { graph: ModelGraph; entity: EntityId | null; select: (id: EntityId) => void }) {
  const counts = graph.counts;
  // `entity` comes from the URL; an unknown one shows the default table rather than crashing.
  const chosen = (entity && byId.get(entity)) || byId.get('entry')!;
  return (
    <div className="dm">
      <p className="dm-lede">
        Every record {FRAMEWORK.name} stores, how the tables relate, and how many rows each holds right now. Select a table to see its fields and real records.
      </p>
      <Diagram counts={counts} selected={chosen.id} select={select} />
      <Inspector entity={chosen} graph={graph} select={select} />
    </div>
  );
}

function Diagram({ counts, selected, select }: { counts: Counts; selected: EntityId; select: (id: EntityId) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const boxes = useRef(new Map<EntityId, HTMLElement>());
  const [lines, setLines] = useState<Array<{ key: string; d: string; x: number; y: number; label: string; card: string; hot: boolean }>>([]);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const draw = () => {
      const o = el.getBoundingClientRect();
      const next: typeof lines = [];
      if (el.clientWidth >= 860) {
        for (const [from, to, label, card] of RELATIONSHIPS) {
          const a = boxes.current.get(from)?.getBoundingClientRect();
          const b = boxes.current.get(to)?.getBoundingClientRect();
          if (!a || !b) continue;
          // Connect facing sides; the y sits on the smaller box's centre, clamped into the taller box.
          const leftToRight = a.left < b.left;
          const [l, r] = leftToRight ? [a, b] : [b, a];
          const small = l.height < r.height ? l : r;
          const tall = small === l ? r : l;
          const y = Math.max(tall.top + 24, Math.min(tall.bottom - 24, small.top + small.height / 2)) - o.top;
          const x1 = l.right - o.left;
          const x2 = r.left - o.left;
          next.push({ key: `${from}-${to}`, d: `M${x1},${y} H${x2}`, x: (x1 + x2) / 2, y, label, card, hot: from === selected || to === selected });
        }
      }
      setLines(next);
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
  }, [selected]);

  const card = (id: EntityId) => {
    const e = byId.get(id)!;
    const keys = e.fields.filter((f) => f[2]);
    return (
      <button
        key={id}
        type="button"
        className={`dm-entity dm-${id} ${selected === id ? 'selected' : ''}`}
        aria-pressed={selected === id}
        onClick={() => select(id)}
        ref={(el) => {
          if (el) boxes.current.set(id, el);
        }}
      >
        <span className="dm-entity-head">
          <span className="dm-entity-name">{e.name}</span>
          {e.prefix && <span className="dm-prefix">{e.prefix}</span>}
        </span>
        <span className="dm-table">{e.table}</span>
        <span className="dm-keys">
          {keys.map(([n, , k]) => (
            <span key={n}>
              <b>{k}</b> {n}
            </span>
          ))}
          <span className="dm-more">+{e.fields.length - keys.length} fields</span>
        </span>
        <span className="dm-rows">
          {e.count(counts).toLocaleString()} <small>rows</small>
        </span>
      </button>
    );
  };

  return (
    <div className="dm-diagram" ref={root}>
      <svg className="dm-lines" aria-hidden="true">
        {lines.map((l) => (
          <path key={l.key} d={l.d} className={l.hot ? 'hot' : ''} />
        ))}
      </svg>
      {lines.map((l) => (
        <span key={l.key} className={`dm-rel ${l.hot ? 'hot' : ''}`} style={{ left: l.x, top: l.y }} aria-hidden="true">
          {l.label} <em>{l.card}</em>
        </span>
      ))}
      <div className="dm-col">{['domain', 'subdomain', 'source'].map((id) => card(id as EntityId))}</div>
      <div className="dm-col dm-hub">{card('entry')}</div>
      <div className="dm-col">{['relation', 'purpose', 'path'].map((id) => card(id as EntityId))}</div>
      <div className="dm-personal">
        <p className="dm-group-label">Personal · stored apart from the library content, referenced by key</p>
        <div className="dm-personal-row">{['saved', 'recent'].map((id) => card(id as EntityId))}</div>
      </div>
    </div>
  );
}

function Inspector({ entity, graph, select }: { entity: Entity; graph: ModelGraph; select: (id: EntityId) => void }) {
  const related = RELATIONSHIPS.filter(([f, t]) => f === entity.id || t === entity.id);
  const fkTargets = entity.fields.filter((f) => f[2] === 'FK' || (f[2] === 'PK' && f[3].includes('→')));
  return (
    <section className="dm-inspector" aria-labelledby="dm-title">
      <header className="dm-ins-head">
        <div>
          <h2 id="dm-title">
            {entity.name} {entity.prefix && <span className="dm-prefix">{entity.prefix}</span>}
          </h2>
          <p>{entity.summary}</p>
        </div>
        <p className="dm-ins-count">
          <b>{entity.count(graph.counts).toLocaleString()}</b> rows in <code>{entity.table}</code>
        </p>
      </header>

      <div className="dm-ins-grid">
        <div>
          <h3>Fields</h3>
          <table className="dm-fields">
            <thead>
              <tr>
                <th scope="col">Field</th>
                <th scope="col">Type</th>
                <th scope="col">Key</th>
                <th scope="col">Meaning</th>
              </tr>
            </thead>
            <tbody>
              {entity.fields.map(([n, t, k, m]) => (
                <tr key={n}>
                  <td>
                    <code>{n}</code>
                  </td>
                  <td>{t}</td>
                  <td>{k && <span className="dm-key">{k}</span>}</td>
                  <td>{m}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {entity.links && (
            <>
              <h3>Link tables</h3>
              <ul className="dm-links">
                {entity.links.map(([name, table, count, meaning]) => (
                  <li key={table}>
                    <b>{name}</b> <code>{table}</code> · {count(graph.counts).toLocaleString()} rows
                    <span>{meaning}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <div>
          {(related.length > 0 || fkTargets.length > 0) && (
            <>
              <h3>Relationships</h3>
              <ul className="dm-links">
                {related.map(([f, t, label, card]) => {
                  const other = byId.get(f === entity.id ? t : f)!;
                  return (
                    <li key={`${f}-${t}`}>
                      <button type="button" className="dm-jump" onClick={() => select(other.id)}>
                        {byId.get(f)!.name} {label} {byId.get(t)!.name}
                      </button>
                      <span>{card}</span>
                    </li>
                  );
                })}
                {entity.group === 'personal' &&
                  fkTargets.map(([n, , , m]) => (
                    <li key={n}>
                      <b>{n}</b>
                      <span>{m}</span>
                    </li>
                  ))}
              </ul>
            </>
          )}
          <h3>Sample records</h3>
          <Samples entity={entity.id} graph={graph} />
        </div>
      </div>
    </section>
  );
}

function Samples({ entity, graph }: { entity: EntityId; graph: ModelGraph }) {
  const { domains } = useMeta();
  const sources = useQuery<Source[]>(entity === 'source' ? '/sources' : null).data;
  const paths = useQuery<PathSummary[]>(entity === 'path' ? '/paths' : null).data;
  const title = new Map(graph.entries.map((e) => [e.id, e.title]));
  const byCode = <T extends { code: string }>(rows: T[]) => [...rows].sort((a, b) => a.code.localeCompare(b.code)).slice(0, 6);

  let head: string[] = [];
  let rows: Array<{ key: string; cells: React.ReactNode[] }> = [];
  if (entity === 'domain') {
    head = ['Code', 'Name', 'Entries'];
    rows = byCode(domains).map((d) => ({ key: d.id, cells: [d.code, <Link key="l" href={libraryHref({ domain: d.id })}>{d.name}</Link>, d.assetCount] }));
  } else if (entity === 'entry') {
    head = ['Code', 'Title', 'Type'];
    rows = byCode(graph.entries).map((e) => ({ key: e.id, cells: [e.code, <Link key="l" href={libraryHref({ sel: e.id })}>{e.title}</Link>, ASSET_TYPE_LABEL[e.type]] }));
  } else if (entity === 'subdomain') {
    head = ['Code', 'Name', 'Domain'];
    const domainName = new Map(domains.map((d) => [d.id, d.name]));
    rows = byCode(graph.subdomains).map((sd) => ({ key: sd.id, cells: [sd.code, sd.name, domainName.get(sd.domainId) ?? sd.domainId] }));
  } else if (entity === 'purpose') {
    head = ['Code', 'Name', 'Question'];
    rows = byCode(graph.purposes).map((pu) => ({ key: pu.id, cells: [pu.code, pu.name, pu.question] }));
  } else if (entity === 'relation') {
    head = ['Code', 'From', 'Type', 'To'];
    rows = byCode(graph.relations).map((r) => ({ key: r.id, cells: [r.code, title.get(r.fromId), RELATION_LABEL[r.type].out, title.get(r.toId)] }));
  } else if (entity === 'source' && sources) {
    head = ['Code', 'Work', 'Cited by'];
    rows = byCode(sources).map((s) => ({ key: s.id, cells: [s.code, `${s.authors}${s.year ? ` (${s.year})` : ''}. ${s.title}`, s.usageCount] }));
  } else if (entity === 'path' && paths) {
    head = ['Code', 'Title', 'Steps'];
    rows = byCode(paths).map((p) => ({ key: p.id, cells: [p.code, <Link key="l" href={`/paths/${p.id}`}>{p.title}</Link>, p.steps] }));
  }

  if (!head.length)
    return <p className="dm-empty">{entity === 'saved' || entity === 'recent' ? 'Personal records are yours alone and are not listed here.' : 'Loading…'}</p>;
  return (
    <table className="dm-samples">
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.key}>
            {r.cells.map((c, i) => (
              <td key={i} className={i === 0 ? 'dm-code' : undefined}>
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export type { EntityId };
