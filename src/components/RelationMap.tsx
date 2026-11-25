import { useLayoutEffect, useRef, useState } from 'react';
import { navigate } from '../lib/router.ts';
import type { AssetDetail, RelatedAsset } from '../../shared/vocab.ts';

/** Place each relation by what it means for the centre entry. */
function group(r: RelatedAsset): 'foundations' | 'enables' | 'related' {
  if ((r.type === 'builds_on' && r.direction === 'out') || (r.type === 'prerequisite_for' && r.direction === 'in')) return 'foundations';
  if ((r.type === 'builds_on' && r.direction === 'in') || (r.type === 'prerequisite_for' && r.direction === 'out')) return 'enables';
  return 'related';
}

interface Edge {
  id: string;
  d: string;
  analogy: boolean;
}

/**
 * A focused, one-hop map of an entry's connections, laid out like data lineage:
 * what it builds on (left), the entry (centre), what it enables (right), related ideas below.
 * Nodes are ordinary buttons laid out by CSS; edges are measured from the layout and drawn in SVG.
 */
export function RelationMap({ asset, hrefFor }: { asset: AssetDetail; hrefFor: (id: string) => string }) {
  const root = useRef<HTMLDivElement>(null);
  const center = useRef<HTMLDivElement>(null);
  const nodes = useRef(new Map<string, HTMLButtonElement>());
  const relatedGrid = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [hot, setHot] = useState<string | null>(null);
  // Below this width a left-to-right map would force edges through nodes; use an indented tree instead.
  const [narrow, setNarrow] = useState(false);

  const groups = { foundations: [] as RelatedAsset[], enables: [] as RelatedAsset[], related: [] as RelatedAsset[] };
  for (const r of asset.related) groups[group(r)].push(r);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const draw = () => {
      const isNarrow = el.clientWidth < 560;
      if (isNarrow !== narrow) {
        setNarrow(isNarrow); // re-renders in the other layout; this effect then runs again
        return;
      }
      const c = center.current?.getBoundingClientRect();
      if (isNarrow || !c) {
        setEdges([]);
        return;
      }
      const o = el.getBoundingClientRect();
      const cy = c.top + c.height / 2 - o.top;
      const curve = (x1: number, y1: number, x2: number, y2: number) => {
        const k = (x2 - x1) / 2;
        return `M${x1},${y1} C${x1 + k},${y1} ${x2 - k},${y2} ${x2},${y2}`;
      };
      const next: Edge[] = [];
      // Columns: one curve per connection. Nodes are stacked, so curves never cross a node.
      for (const r of [...groups.foundations, ...groups.enables]) {
        const n = nodes.current.get(r.relationId)?.getBoundingClientRect();
        if (!n) continue;
        const ny = n.top + n.height / 2 - o.top;
        const d = group(r) === 'foundations' ? curve(n.right - o.left, ny, c.left - o.left, cy) : curve(c.right - o.left, cy, n.left - o.left, ny);
        next.push({ id: r.relationId, d, analogy: r.basis === 'analogy' });
      }
      // Related grid: one stem to a bracket over the grid, so no line passes through a node.
      const g = relatedGrid.current?.getBoundingClientRect();
      if (g) {
        const cx = c.left + c.width / 2 - o.left;
        const bus = g.top - o.top - 9; // the grid's top margin reserves this band below the heading
        next.push({ id: 'related-stem', d: `M${cx},${c.bottom - o.top} V${bus}`, analogy: false });
        next.push({ id: 'related-bracket', d: `M${g.left - o.left + 8},${bus + 6} V${bus} H${g.right - o.left - 8} V${bus + 6}`, analogy: false });
      }
      setEdges(next);
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
    // groups derive from asset; narrow is the layout currently rendered
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asset, narrow]);

  if (asset.related.length === 0) {
    return <p className="map-empty">No connections yet.</p>;
  }

  const node = (r: RelatedAsset) => (
    <button
      key={r.relationId}
      type="button"
      className={`map-node ${r.basis === 'analogy' ? 'analogy' : ''}`}
      ref={(el) => {
        if (el) nodes.current.set(r.relationId, el);
        else nodes.current.delete(r.relationId);
      }}
      onClick={() => navigate(hrefFor(r.asset.id))}
      onMouseEnter={() => setHot(r.relationId)}
      onMouseLeave={() => setHot(null)}
      onFocus={() => setHot(r.relationId)}
      onBlur={() => setHot(null)}
      title={r.note}
      aria-label={`${r.label}${r.basis === 'analogy' ? ' (analogy)' : ''}: ${r.asset.title}. ${r.note}`}
    >
      <span className="rel">{r.label}</span>
      <span className="name">{r.asset.title}</span>
    </button>
  );

  const column = (title: string, list: RelatedAsset[], empty: string) => (
    <div className="map-col">
      <h4>{title}</h4>
      {list.length ? list.map(node) : <p className="map-empty">{empty}</p>}
    </div>
  );

  if (narrow) {
    const branch = (title: string, list: RelatedAsset[]) =>
      list.length > 0 && (
        <div className="map-branch">
          <h4>{title}</h4>
          {list.map(node)}
        </div>
      );
    return (
      <div className="map narrow" ref={root} role="group" aria-label={`Connection map for ${asset.title}`}>
        <div className="map-center" ref={center}>
          <span className="name">{asset.title}</span>
          <span className="id">{asset.id}</span>
        </div>
        <div className="map-trunk">
          {branch('Builds on', groups.foundations)}
          {branch('Foundation for', groups.enables)}
          {branch('Related', groups.related)}
        </div>
        <Legend />
      </div>
    );
  }

  return (
    <div className="map" ref={root} role="group" aria-label={`Connection map for ${asset.title}`}>
      <svg className="edges" aria-hidden="true">
        {edges.map((e) => (
          <path key={e.id} d={e.d} className={`${e.analogy ? 'analogy' : ''} ${hot === e.id ? 'hot' : ''}`} />
        ))}
      </svg>
      <div className="map-grid">
        {column('Builds on', groups.foundations, 'None recorded')}
        <div className="map-center" ref={center}>
          <span className="name">{asset.title}</span>
          <span className="id">{asset.id}</span>
        </div>
        {column('Foundation for', groups.enables, 'None recorded')}
      </div>
      {groups.related.length > 0 && (
        <div className="map-related">
          <h4>Related</h4>
          <div className="nodes" ref={relatedGrid}>
            {groups.related.map(node)}
          </div>
        </div>
      )}
      <Legend />
    </div>
  );
}

function Legend() {
  return (
    <div className="map-legend" aria-hidden="true">
      <span>
        <i /> Direct link
      </span>
      <span>
        <i className="dash" /> Analogy
      </span>
      <span>Select an entry to re-centre the map</span>
    </div>
  );
}
