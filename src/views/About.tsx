import { useState } from 'react';
import { useQuery } from '../lib/api.ts';
import { libraryHref, navigate, useLocation } from '../lib/router.ts';
import { KnowledgeMap } from './KnowledgeMap.tsx';
import { DataModel, type EntityId } from './DataModel.tsx';
import { ApproachBody } from './Approach.tsx';
import { ErrorNotice, Link, PageHead, Skeleton, useMeta } from '../components/ui.tsx';
import { RELATION_LABEL, type Domain, type ModelGraph } from '../../shared/vocab.ts';

const shortName = (d: Domain) => d.name.split(/[ &]/)[0]!;

const VIEWS = [
  ['approach', 'Approach'],
  ['information', 'Information model'],
  ['data', 'Data model'],
] as const;
type View = (typeof VIEWS)[number][0];

/**
 * About: what the catalogue is and how it is built, in three tabs. Approach: the ratio every choice is judged
 * by. Information model: its parts and roles, then how domains connect. Data model: the real schema
 * with live counts. Every number leads to its records.
 */
export function About() {
  const { data, error, reload } = useQuery<ModelGraph>('/model');
  const { domains } = useMeta();
  const { params } = useLocation();
  const asked = params.get('view');
  const view: View = VIEWS.find(([v]) => v === asked)?.[0] ?? 'approach';
  const entity = params.get('entity') as EntityId | null;
  // One width for every tab, so switching never moves the header; the Approach text keeps its own measure.
  const pageClass = 'page page-wide model-full';
  const go = (next: Record<string, string | null>) => {
    const p = new URLSearchParams(params);
    for (const [k, v] of Object.entries(next)) if (v === null) p.delete(k);
    else p.set(k, v);
    const q = p.toString();
    navigate(q ? `/about?${q}` : '/about', { replace: true });
  };

  if (error && !data)
    return (
      <div className={pageClass}>
        <ErrorNotice error={error} onRetry={reload} />
      </div>
    );
  if (view === 'approach')
    return (
      <div className={`${pageClass} model`}>
        <AboutHead view={view} go={go} />
        <ApproachBody />
      </div>
    );
  if (!data || !domains.length)
    return (
      <div className={pageClass}>
        <Skeleton rows={10} />
      </div>
    );

  return (
    <div className={`${pageClass} model`}>
      <AboutHead view={view} go={go} />
      {view === 'information' ? (
        <>
          <KnowledgeMap graph={data} domains={domains} params={params} set={go} />
          <DomainMatrix graph={data} domains={domains} />
        </>
      ) : (
        <DataModel graph={data} entity={entity} select={(id) => go({ entity: id })} />
      )}
    </div>
  );
}

function AboutHead({ view, go }: { view: View; go: (next: Record<string, string | null>) => void }) {
  return (
    <PageHead title="About">
      <span className="seg" role="group" aria-label="About view">
        {VIEWS.map(([v, label]) => (
          <button key={v} type="button" aria-pressed={view === v} onClick={() => view !== v && go({ view: v === 'approach' ? null : v, entity: null, part: null })}>
            {label}
          </button>
        ))}
      </span>
    </PageHead>
  );
}

// ───────────── Domain × domain connection matrix ─────────────

function DomainMatrix({ graph, domains }: { graph: ModelGraph; domains: Domain[] }) {
  const home = new Map(graph.entries.map((e) => [e.id, e.domainId]));
  const title = new Map(graph.entries.map((e) => [e.id, e.title]));
  const key = (a: string, b: string) => [a, b].sort().join('|');
  const counts = new Map<string, number>();
  for (const r of graph.relations) {
    const k = key(home.get(r.fromId)!, home.get(r.toId)!);
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  const max = Math.max(1, ...counts.values());
  // Default to the strongest link between two different domains.
  const strongest = [...counts.entries()].filter(([k]) => k.split('|')[0] !== k.split('|')[1]).sort((a, b) => b[1] - a[1])[0]?.[0];
  const [sel, setSelRaw] = useState<string | null>(strongest ?? null);
  const [showAll, setShowAll] = useState(false);
  const setSel = (k: string) => {
    setSelRaw(k);
    setShowAll(false);
  };
  const PREVIEW = 5;
  const byId = new Map(domains.map((d) => [d.id, d]));
  const [a, b] = sel ? (sel.split('|') as [string, string]) : [null, null];
  const links = sel ? graph.relations.filter((r) => key(home.get(r.fromId)!, home.get(r.toId)!) === sel) : [];

  return (
    <section className="model-section" aria-labelledby="dm-title">
      <div className="model-head">
        <h2 id="dm-title">Connections between domains</h2>
        <p>How many links join entries whose home domains are in each row and column. The diagonal counts links within a domain.</p>
      </div>
      <div className="matrix-wrap">
        <table className="matrix">
          <thead>
            <tr>
              <td />
              {domains.map((d) => (
                <th key={d.id} scope="col" title={d.name}>
                  {shortName(d)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {domains.map((row) => (
              <tr key={row.id}>
                <th scope="row" title={row.name}>
                  {shortName(row)}
                </th>
                {domains.map((col) => {
                  const k = key(row.id, col.id);
                  const n = counts.get(k) ?? 0;
                  return (
                    <td key={col.id}>
                      <button
                        type="button"
                        className={`heat ${n === 0 ? 'zero' : ''}`}
                        style={{ '--t': n / max } as React.CSSProperties}
                        aria-pressed={sel === k}
                        disabled={n === 0}
                        title={`${row.name} ↔ ${col.name}: ${n} link${n === 1 ? '' : 's'}`}
                        aria-label={`${row.name} and ${col.name}: ${n} links`}
                        onClick={() => setSel(k)}
                      >
                        {n}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sel && a && b && (
        <div className="drill" aria-live="polite">
          <h3>
            {byId.get(a)?.name} {a !== b && <>↔ {byId.get(b)?.name}</>}
            <span className="muted"> · {links.length} links</span>
          </h3>
          <ul className="drill-list">
            {(showAll ? links : links.slice(0, PREVIEW)).map((r) => (
              <li key={r.id}>
                <Link href={libraryHref({ sel: r.fromId })}>{title.get(r.fromId)}</Link>
                <span className="drill-rel">
                  {RELATION_LABEL[r.type].out.toLowerCase()}
                </span>
                <Link href={libraryHref({ sel: r.toId })}>{title.get(r.toId)}</Link>
                <span className="drill-note">{r.note}</span>
              </li>
            ))}
          </ul>
          {links.length > PREVIEW && (
            <button type="button" className="btn btn-quiet btn-sm" style={{ marginTop: 6 }} onClick={() => setShowAll(!showAll)}>
              {showAll ? 'Show fewer' : `Show all ${links.length}`}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
