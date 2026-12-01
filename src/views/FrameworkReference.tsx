import { Fragment, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AuthorityBadge, EntryIcon, Link, TypeTag, domainColor } from '../components/ui.tsx';
import { DOMAIN_BY_ID, FRAMEWORK, HIERARCHY_VERSION, LIFECYCLE, PLACEMENT, SUBDOMAIN_BY_ID, refOf } from '../../shared/framework.ts';
import { ASSET_TYPE_LABEL, LIFECYCLE_LABEL, RELATION_LABEL, type Domain, type ModelGraph } from '../../shared/vocab.ts';

/*
 * Reference: the whole catalogue on one screen, as a compact table of icons. Rows are the field tree
 * (sub-domains under their domain, the entry's permanent home); columns are the stages of the lifecycle facet
 * (docs/MODEL.md §3.3), the same groups the Library uses; an entry sits under its first stage. Kind is a
 * tag on the entry, not a column: it describes the idea, it is not how anyone looks for one. Every entry is
 * one icon. Pointing at an icon shows a small card beside it, reads it in the panel, and lights the entries
 * it connects to; selecting it pins it there.
 */

type Entry = ModelGraph['entries'][number];

/** The columns: the lifecycle stages, in life order. Rows are always the field tree, the one hierarchy. */
const COLUMNS = LIFECYCLE.map((u) => ({ id: u.id, label: u.name, hint: u.question }));
type Column = (typeof COLUMNS)[number];
const columnOf = (e: Entry) => e.lifecycle[0] ?? '';

/** How to cite an entry of the standard. */
export const citation = (e: { id: string; title: string }) => `${FRAMEWORK.name} ${HIERARCHY_VERSION}, ${refOf('entry', e.id) ?? e.id}: ${e.title}.`;

export function ReferenceView({ graph, domains, params, set }: { graph: ModelGraph; domains: Domain[]; params: URLSearchParams; set: (patch: Record<string, string | null>) => void }) {
  const pinned = params.get('node')?.startsWith('e:') ? params.get('node')!.slice(2) : null;
  const columns = COLUMNS;
  const [hover, setHover] = useState<string | null>(null);
  // Where the hovered icon sits on screen, so its card can sit beside it.
  const [anchor, setAnchor] = useState<DOMRect | null>(null);
  const point = (id: string | null, el?: Element) => {
    setHover(id);
    setAnchor(id && el ? el.getBoundingClientRect() : null);
  };
  const [hoverCol, setHoverCol] = useState<string | null>(null);
  const active = hover ?? pinned;

  const byId = useMemo(() => new Map(graph.entries.map((e) => [e.id, e])), [graph]);
  const neighbours = useMemo(() => {
    const m = new Map<string, Set<string>>();
    for (const r of graph.relations) {
      m.set(r.fromId, (m.get(r.fromId) ?? new Set()).add(r.toId));
      m.set(r.toId, (m.get(r.toId) ?? new Set()).add(r.fromId));
    }
    return m;
  }, [graph]);
  const cells = useMemo(() => {
    const rank = (e: Entry) => SUBDOMAIN_BY_ID.get(e.subdomainId ?? '')?.entries.findIndex(([id]) => id === e.id) ?? 99;
    const m = new Map<string, Entry[]>();
    for (const e of [...graph.entries].sort((a, b) => rank(a) - rank(b))) {
      const k = `${e.subdomainId}|${columnOf(e)}`;
      m.set(k, [...(m.get(k) ?? []), e]);
    }
    return m;
  }, [graph]);
  const lit = active ? (neighbours.get(active) ?? new Set<string>()) : null;
  const columnCount = (id: string) => graph.entries.filter((e) => columnOf(e) === id).length;
  /** The entry's lifecycle stages: the lifecycle facet in one line. */
  const stagesOf = (e: Entry) => e.lifecycle.map((l) => LIFECYCLE_LABEL[l]).join(', ') || 'No stage yet';
  const domainIds = domains.filter((d) => DOMAIN_BY_ID.has(d.id)).map((d) => d.id);
  // Each icon takes its home domain's colour, as on the Explorer graph.
  const tint = (domainId: string) => ({ '--dc': domainColor(domains.find((d) => d.id === domainId)) }) as React.CSSProperties;

  return (
    <div className="fw-body">
      <section className="fw-canvas rf-canvas" aria-label="Catalogue reference">
        <div className="rf-scroll" onPointerLeave={() => point(null)} onScroll={() => anchor && point(null)}>
          <div className={`rf-grid ${active ? 'has-active' : ''}`} style={{ '--rf-cols': columns.length } as React.CSSProperties} role="grid" aria-label="Entries by sub-domain and lifecycle stage">
            <span className="rf-head rf-corner" role="columnheader">
              Ref
            </span>
            <span className="rf-head rf-corner" role="columnheader">
              Sub-domain
            </span>
            {columns.map((c) => (
              <span key={c.id} className={`rf-head ${hoverCol === c.id ? 'lit' : ''}`} role="columnheader" title={c.hint} onPointerEnter={() => setHoverCol(c.id)} onPointerLeave={() => setHoverCol(null)}>
                <b>{c.label}</b>
                <span className="rf-n">{columnCount(c.id)}</span>
              </span>
            ))}
            {domainIds.map((did) => {
              const d = DOMAIN_BY_ID.get(did)!;
              return (
                <Fragment key={did}>
                  <span className="rf-domain" role="rowheader" style={{ gridColumn: '1 / -1' }}>
                    <span className="rf-ref">{refOf('domain', did)}</span>
                    {d.name}
                    <span className="rf-n">{graph.entries.filter((e) => e.domainId === did).length}</span>
                  </span>
                  {d.subdomains.map((s) => (
                    <Fragment key={s.id}>
                      <span className="rf-ref rf-subref">{refOf('sub', s.id, did)}</span>
                      <span className="rf-rowhead" role="rowheader" title={s.question}>
                        {s.name}
                      </span>
                      {columns.map((c) => {
                        const list = cells.get(`${s.id}|${c.id}`) ?? [];
                        return (
                          <div key={c.id} role="gridcell" className={`rf-cell ${hoverCol && hoverCol !== c.id ? 'dim' : ''}`} aria-label={`${s.name}, ${c.label}: ${list.length}`}>
                            {list.map((e) => (
                              <button
                                key={e.id}
                                type="button"
                                className={`rf-chip ${active === e.id ? 'active' : ''} ${pinned === e.id ? 'pinned' : ''} ${lit?.has(e.id) ? 'lit' : ''}`}
                                aria-label={`${refOf('entry', e.id) ?? e.code} ${e.title}`}
                                aria-pressed={pinned === e.id}
                                style={tint(did)}
                                onPointerEnter={(ev) => point(e.id, ev.currentTarget)}
                                onFocus={(ev) => point(e.id, ev.currentTarget)}
                                onBlur={() => point(null)}
                                onClick={() => set({ node: pinned === e.id ? null : `e:${e.id}` })}
                              >
                                <EntryIcon id={e.id} />
                              </button>
                            ))}
                          </div>
                        );
                      })}
                    </Fragment>
                  ))}
                </Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {hover && anchor && byId.get(hover) && createPortal(<HoverCard e={byId.get(hover)!} at={anchor} stagesOf={stagesOf} />, document.body)}
      <aside className="fw-panel rf-panel">
        <div aria-live="polite">
          {active && byId.get(active) ? (
            <EntryCard e={byId.get(active)!} graph={graph} byId={byId} pinned={pinned === active} stagesOf={stagesOf} tint={tint} onPick={(id) => set({ node: `e:${id}` })} />
          ) : (
            <Legend columns={columns} columnCount={columnCount} total={graph.entries.length} />
          )}
        </div>
      </aside>
    </div>
  );
}

/**
 * The card beside a hovered icon: reference, kind, title, and the full summary, never cut. It sits above
 * the icon when its measured height fits there, otherwise below; the measure runs before paint, so it
 * never flickers between the two.
 */
function HoverCard({ e, at, stagesOf }: { e: Entry; at: DOMRect; stagesOf: (e: Entry) => string }) {
  const W = 300;
  const GAP = 8;
  const card = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => setHeight(card.current?.offsetHeight ?? 0), [e.id]);
  const below = at.top - GAP - height < GAP;
  const left = Math.max(GAP, Math.min(window.innerWidth - W - GAP, at.left + at.width / 2 - W / 2));
  return (
    <div ref={card} className="rf-card" role="tooltip" style={{ left, width: W, top: below ? at.bottom + GAP : at.top - GAP - height }}>
      <span className="rf-card-head">
        <span className="rf-ref">{refOf('entry', e.id) ?? e.code}</span>
        <span className="rf-card-kind">
          {ASSET_TYPE_LABEL[e.type]} · {stagesOf(e)}
        </span>
      </span>
      <b>{e.title}</b>
      <span className="rf-card-text">{e.definition}</span>
    </div>
  );
}

function Legend({ columns, columnCount, total }: { columns: Column[]; columnCount: (id: string) => number; total: number }) {
  return (
    <div className="fw-detail">
      <p className="fw-kicker">Index</p>
      <h2>{total} entries, one screen</h2>
      <p className="fw-lede">Rows are the sub-domains, where each idea lives and is cited. Columns are the lifecycle stage it acts on.</p>
      <ul className="rf-legend">
        {columns.map((c) => (
          <li key={c.id}>
            <b>{c.label}</b>
            <span>{c.hint}</span>
            <span className="rf-n">{columnCount(c.id)}</span>
          </li>
        ))}
      </ul>
      <p className="fw-note">Point at an icon to read it and light its connections. Select it to pin.</p>
    </div>
  );
}

function EntryCard({ e, graph, byId, pinned, stagesOf, tint, onPick }: { e: Entry; graph: ModelGraph; byId: Map<string, Entry>; pinned: boolean; stagesOf: (e: Entry) => string; tint: (domainId: string) => React.CSSProperties; onPick: (id: string) => void }) {
  const sub = SUBDOMAIN_BY_ID.get(e.subdomainId ?? '');
  const links = graph.relations.filter((r) => r.fromId === e.id || r.toId === e.id);
  return (
    <div className="fw-detail">
      <p className="fw-kicker">
        <span className="rf-ref">{refOf('entry', e.id) ?? e.code}</span> · {DOMAIN_BY_ID.get(e.domainId)?.name}
        {sub && ` › ${sub.name}`}
      </p>
      <h2 className="rf-entry-title" style={tint(e.domainId)}>
        <EntryIcon id={e.id} size="lg" /> {e.title}
      </h2>
      <div className="fw-tags">
        <TypeTag type={e.type} />
        <AuthorityBadge authority={e.authority} />
      </div>
      <p className="fw-muted">Lifecycle: {stagesOf(e)}</p>
      <p className="fw-lede">{e.definition}</p>
      {PLACEMENT.get(e.id)?.why && <p className="fw-muted">{PLACEMENT.get(e.id)!.why}</p>}
      {links.length > 0 && (
        <>
          <h3>
            Connects to <span className="fw-score">{links.length}</span>
          </h3>
          <ul className="rf-links">
            {links.map((r) => {
              const other = byId.get(r.fromId === e.id ? r.toId : r.fromId);
              if (!other) return null;
              return (
                <li key={r.id}>
                  <button type="button" style={tint(other.domainId)} onClick={() => onPick(other.id)}>
                    <EntryIcon id={other.id} />
                    <span>{other.title}</span>
                    <small>{RELATION_LABEL[r.type][r.fromId === e.id ? 'out' : 'in']}</small>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
      <h3>Cite as</h3>
      <p className="rf-cite">
        <span>{citation(e)}</span>
        <button type="button" className="btn btn-sm" onClick={() => void navigator.clipboard?.writeText(citation(e)).catch(() => undefined)}>
          Copy
        </button>
      </p>
      <div className="fw-actions">
        <Link className="btn btn-primary btn-sm" href={`/asset/${e.id}`}>
          Open entry
        </Link>
        {!pinned && <span className="fw-muted">Select the icon to pin</span>}
      </div>
    </div>
  );
}
