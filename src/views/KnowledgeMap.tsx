import { useQuery } from '../lib/api.ts';
import { FRAMEWORK } from '../../shared/framework.ts';
import { Icon, type IconName } from '../components/Icon.tsx';
import { Link, domainColor, domainIcon } from '../components/ui.tsx';
import {
  ASSET_TYPES,
  ASSET_TYPE_LABEL,
  AUTHORITY_LABEL,
  AUTHORITY_LEVELS,
  LIFECYCLE_LABEL,
  LIFECYCLE_STAGES,
  RELATION_LABEL,
  RELATION_TYPES,
  type Domain,
  type ModelGraph,
  type PathSummary,
} from '../../shared/vocab.ts';

/*
 * Knowledge map: the system itself as a visual framework, not the entries.
 * Three layers, read top to bottom: how knowledge is organised, how it connects, and how it
 * becomes yours. Every part shows live numbers; selecting one explains its role and where to use it.
 */

type PartId = 'domains' | 'subdomains' | 'entries' | 'types' | 'lifecycle' | 'connections' | 'authority' | 'paths';

interface Part {
  id: PartId;
  name: string;
  icon: IconName;
  count: (g: ModelGraph) => number | string;
  role: string;
  /** What this part does for your understanding. */
  why: string;
  go: { label: string; href: string };
}

const PARTS: Record<PartId, Part> = {
  domains: {
    id: 'domains', name: 'Domains', icon: 'database', count: (g) => g.counts.domains,
    role: 'The broad questions about data, the one tree every idea is filed in once and cited from.',
    why: 'An idea lives where the question it answers lives, so you always know where to find it and what it is about.',
    go: { label: 'Open the reference', href: '/reference' },
  },
  subdomains: {
    id: 'subdomains', name: 'Sub-domains', icon: 'list', count: (g) => g.counts.subdomains,
    role: 'Sharper questions inside each domain.',
    why: 'Small, coherent groups are easier to hold in mind than one long list. Each answers one sharper question.',
    go: { label: 'Open the reference', href: '/reference' },
  },
  entries: {
    id: 'entries', name: 'Entries', icon: 'library', count: (g) => g.counts.entries,
    role: 'One concept each, written the same way: definition, explanation, use, example, watch out.',
    why: 'A fixed shape means every idea answers the same practical questions, so they are quick to compare and apply.',
    go: { label: 'Open the library', href: '/' },
  },
  types: {
    id: 'types', name: 'Kinds', icon: 'concept', count: () => ASSET_TYPES.length,
    role: 'What kind of idea it is: a practice, a technique, a design, or a concept.',
    why: 'The kind tells you how to use an idea: organise with it, perform it, build it, or understand it.',
    go: { label: 'Open the reference', href: '/reference' },
  },
  lifecycle: {
    id: 'lifecycle', name: 'Lifecycle', icon: 'cycle', count: () => LIFECYCLE_STAGES.length,
    role: 'The stage of a data asset’s life an idea acts on, from planning to retirement.',
    why: 'When you work at one stage, the lifecycle gathers the ideas that act there, from every domain.',
    go: { label: 'Browse by stage', href: '/' },
  },
  connections: {
    id: 'connections', name: 'Connections', icon: 'link', count: (g) => g.counts.relations,
    role: 'Typed, explained links between entries: broader and narrower, prerequisites, realisations, choices, and distinctions.',
    why: 'Understanding is a network, not a list. Every link says why two ideas belong together.',
    go: { label: 'Explore connections', href: '/explore' },
  },
  authority: {
    id: 'authority', name: 'Authority', icon: 'check', count: (g) => g.counts.sources,
    role: 'What backs each definition, and the sources behind it.',
    why: 'A term defined by a standard and one still emerging deserve different confidence. The authority travels with every entry.',
    go: { label: 'Open help', href: '/help' },
  },
  paths: {
    id: 'paths', name: 'Paths', icon: 'route', count: (g) => g.counts.paths,
    role: 'Ordered routes that build one mental model step by step.',
    why: 'Order matters: each step gives the next one something to attach to.',
    go: { label: 'Start a path', href: '/paths' },
  },
};

const LAYERS: Array<{ id: string; name: string; question: string; rows: PartId[][] }> = [
  { id: 'organise', name: 'Organise', question: 'Where does an idea live?', rows: [['domains', 'subdomains', 'entries'], ['types', 'lifecycle']] },
  { id: 'connect', name: 'Connect', question: 'How do ideas relate, and how far can I trust them?', rows: [['connections', 'authority']] },
  { id: 'learn', name: 'Make it yours', question: 'How does an idea become understanding?', rows: [['paths']] },
];

export function KnowledgeMap({ graph: data, domains, params, set }: { graph: ModelGraph; domains: Domain[]; params: URLSearchParams; set: (patch: Record<string, string | null>) => void }) {
  const selected = (params.get('part') as PartId | null) ?? 'entries';
  const select = (id: PartId) => set({ part: id === 'entries' ? null : id });
  const part = PARTS[selected] ?? PARTS.entries;

  return (
    <div className="km">
      <p className="km-intro">How {FRAMEWORK.name} works as a system: ideas are organised, connected, and then made yours.</p>
      <div className="km-body">
        <ol className="km-layers">
          {LAYERS.map((layer, li) => (
            <li key={layer.id} className={`km-layer km-${layer.id}`}>
              <div className="km-layer-head">
                <span className="km-step">{li + 1}</span>
                <b>{layer.name}</b>
                <span>{layer.question}</span>
              </div>
              {layer.rows.map((row, ri) => (
                <div key={ri} className={`km-row ${ri > 0 ? 'km-lenses' : ''}`}>
                  {ri > 0 && <span className="km-row-note">Read across every domain</span>}
                  {row.map((id, i) => (
                    <div key={id} className="km-cell">
                      <PartCard part={PARTS[id]} graph={data} domains={domains} selected={selected === id} onSelect={() => select(id)} />
                      {i < row.length - 1 && ri === 0 && (
                        <span className="km-arrow" aria-hidden="true">
                          <Icon name="chevron" />
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ))}
              {li < LAYERS.length - 1 && (
                <span className="km-down" aria-hidden="true">
                  {li === 0 ? 'entries link to each other and to their sources' : 'connected ideas are put in a learning order'}
                </span>
              )}
            </li>
          ))}
        </ol>

        <aside className="km-detail" aria-live="polite">
          <span className="km-detail-icon">
            <Icon name={part.icon} />
          </span>
          <h2>{part.name}</h2>
          <p className="km-detail-count">{part.count(data)}</p>
          <p>{part.role}</p>
          <h3>Why it matters</h3>
          <p>{part.why}</p>
          <Link className="btn btn-primary" href={part.go.href}>
            {part.go.label} <Icon name="chevron" />
          </Link>
        </aside>
      </div>
    </div>
  );
}

function PartCard({ part, graph, domains, selected, onSelect }: { part: Part; graph: ModelGraph; domains: Domain[]; selected: boolean; onSelect: () => void }) {
  return (
    <button type="button" className={`km-part ${selected ? 'selected' : ''}`} aria-pressed={selected} onClick={onSelect}>
      <span className="km-part-top">
        <span className="km-part-icon">
          <Icon name={part.icon} />
        </span>
        <span className="km-part-name">{part.name}</span>
        <span className="km-part-count">{part.count(graph)}</span>
      </span>
      <span className="km-viz">
        <Mini id={part.id} graph={graph} domains={domains} />
      </span>
    </button>
  );
}

/** A small live visual for each part, so the framework shows real shape, not just labels. */
function Mini({ id, graph, domains }: { id: PartId; graph: ModelGraph; domains: Domain[] }) {
  const bar = (items: Array<[string, number]>, max = Math.max(1, ...items.map(([, n]) => n))) => (
    <span className="km-bars">
      {items.map(([label, n]) => (
        <span key={label} className="km-bar">
          <span className="km-bar-label">{label}</span>
          <span className="km-bar-track">
            <i style={{ width: `${(n / max) * 100}%` }} />
          </span>
          <span className="km-bar-n">{n}</span>
        </span>
      ))}
    </span>
  );
  if (id === 'domains')
    return (
      <span className="km-chips">
        {domains.map((d) => (
          <span key={d.id} className="km-chip" style={{ '--dc': domainColor(d) } as React.CSSProperties}>
            <Icon name={domainIcon(d.id)} /> {d.name}
          </span>
        ))}
      </span>
    );
  if (id === 'subdomains')
    return bar(domains.map((d) => [d.name, graph.subdomains.filter((s) => s.domainId === d.id).length]));
  if (id === 'entries') return bar(domains.map((d) => [d.name, graph.entries.filter((e) => e.domainId === d.id).length]));
  if (id === 'types') return bar(ASSET_TYPES.map((t) => [`${ASSET_TYPE_LABEL[t]}s`, graph.entries.filter((e) => e.type === t).length]));
  if (id === 'lifecycle') return bar(LIFECYCLE_STAGES.map((l) => [LIFECYCLE_LABEL[l], graph.entries.filter((e) => e.lifecycle.includes(l)).length]));
  if (id === 'connections') return bar(RELATION_TYPES.map((t) => [RELATION_LABEL[t].out, graph.relations.filter((r) => r.type === t).length]));
  if (id === 'authority') return bar(AUTHORITY_LEVELS.map((e) => [AUTHORITY_LABEL[e], graph.entries.filter((x) => x.authority === e).length]));
  return <PathNames />;
}

/** The first few paths by name, live, so the card never lists a route that no longer exists. */
function PathNames() {
  const { data } = useQuery<PathSummary[]>('/paths');
  if (!data) return null;
  return (
    <span className="km-text">
      {data
        .slice(0, 3)
        .map((p) => p.title)
        .join(' · ')}
      {data.length > 3 ? ' …' : ''}
    </span>
  );
}
