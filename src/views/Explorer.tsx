import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY, type SimulationLinkDatum, type SimulationNodeDatum } from 'd3-force';
import { useQuery } from '../lib/api.ts';
import { libraryHref, navigate, useLocation } from '../lib/router.ts';
import { Icon } from '../components/Icon.tsx';
import { placeLabels, topPerGroup, type Box } from '../lib/labels.ts';
import { AuthorityBadge, DomainTag, ErrorNotice, Link, Select, Skeleton, TypeTag, domainColor, useMeta } from '../components/ui.tsx';
import { RELATION_LABEL, type AssetDetail, type Domain, type ModelGraph, type PathSummary } from '../../shared/vocab.ts';
import { LIFECYCLE } from '../../shared/framework.ts';
import { ROLES, type LifecycleStage } from '../../shared/vocab.ts';

interface Pos {
  x: number;
  y: number;
}
interface GNode extends SimulationNodeDatum {
  id: string;
  domainId: string;
}
type Edge = ModelGraph['relations'][number];

const MIN_K = 0.2;
const MAX_K = 3;
const clampK = (k: number) => Math.min(MAX_K, Math.max(MIN_K, k));
/** Width the floating side panel takes from the canvas, including its margin. */
const PANEL_SPACE = 348;

/**
 * Visual explorer: the library as one network of entries, grouped by domain. (The architecture map
 * lives on /model.) Layout is computed once per view and drawn still: no jitter, no animation to wait for.
 * All view state lives in the URL, so any view can be bookmarked or shared.
 */
export function Explorer() {
  const { data, error, reload } = useQuery<ModelGraph>('/model');
  const { domains } = useMeta();
  if (error && !data)
    return (
      <div className="page">
        <ErrorNotice error={error} onRetry={reload} />
      </div>
    );
  if (!data || !domains.length)
    return (
      <div className="page">
        <Skeleton rows={8} />
      </div>
    );
  return <ExplorerView graph={data} domains={domains} />;
}

function ExplorerView({ graph, domains }: { graph: ModelGraph; domains: Domain[] }) {
  const { params } = useLocation();
  const focus = params.get('focus');
  const hops = Number(params.get('hops') ?? 0);
  const lens = params.get('lens');
  // Fixed by design: every domain shown, grouped by domain, every link type included.
  const hiddenDomains = new Set<string>();
  const grouped = true;
  const pathId = params.get('path');
  const stage = LIFECYCLE.find((u) => u.id === params.get('stage'))?.id ?? null;
  const { data: pathList } = useQuery<PathSummary[]>('/paths');

  const setParams = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) {
      if (v === null || v === '') next.delete(k);
      else next.set(k, v);
    }
    const s = next.toString();
    navigate(s ? `/explore?${s}` : '/explore', { replace: true });
  };

  // ── Which entries and links are visible ──
  const paramKey = params.toString();
  const visible = useMemo(() => {
    const byId = new Map(graph.entries.map((e) => [e.id, e]));
    let ids = new Set(
      graph.entries.filter((e) => !hiddenDomains.has(e.domainId)).map((e) => e.id),
    );
    let links = graph.relations.filter((r) => ids.has(r.fromId) && ids.has(r.toId));
    if (lens) {
      // A domain's own information model: its entries plus their direct neighbours elsewhere.
      const core = graph.entries.filter((e) => e.domainId === lens).map((e) => e.id);
      const coreSet = new Set(core);
      const all = graph.relations;
      links = all.filter((r) => coreSet.has(r.fromId) || coreSet.has(r.toId));
      ids = new Set([...core, ...links.flatMap((r) => [r.fromId, r.toId])]);
    }
    if (focus && hops > 0 && ids.has(focus)) {
      const keep = new Set([focus]);
      let frontier = [focus];
      for (let h = 0; h < hops; h++) {
        const next: string[] = [];
        for (const r of links) {
          for (const [a, b] of [[r.fromId, r.toId], [r.toId, r.fromId]] as const) {
            if (frontier.includes(a) && !keep.has(b)) {
              keep.add(b);
              next.push(b);
            }
          }
        }
        frontier = next;
      }
      ids = keep;
      links = links.filter((r) => ids.has(r.fromId) && ids.has(r.toId));
    }
    const degree = new Map<string, number>();
    for (const r of links) for (const x of [r.fromId, r.toId]) degree.set(x, (degree.get(x) ?? 0) + 1);
    const entries = [...ids].map((id) => byId.get(id)!).filter(Boolean).sort((a, b) => a.title.localeCompare(b.title));
    return { entries, links, degree };
    // paramKey captures every filter that matters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [graph, paramKey]);

  // ── Deterministic, static layout ──
  const layoutKey = `${visible.entries.map((e) => e.id).join(',')}|${visible.links.length}|${grouped}`;
  const layout = useMemo(() => {
    const radius = (id: string) => 4 + Math.sqrt(visible.degree.get(id) ?? 0) * 1.8;
    const nodes: GNode[] = visible.entries.map((e) => ({ id: e.id, domainId: e.domainId }));
    // Small graphs get more space per node, so their labels can breathe.
    const roomy = nodes.length < 70 ? 1.9 : 1;
    const done = (clusters: Cluster[]) => {
      const pos: Record<string, Pos> = {};
      for (const n of nodes) pos[n.id] = { x: n.x ?? 0, y: n.y ?? 0 };
      return { pos, radius, clusters };
    };
    if (!grouped) {
      const links: SimulationLinkDatum<GNode>[] = visible.links.map((r) => ({ source: r.fromId, target: r.toId }));
      const sim = forceSimulation(nodes)
        .force('link', forceLink<GNode, SimulationLinkDatum<GNode>>(links).id((d) => d.id).distance(46 * roomy).strength(0.18))
        .force('charge', forceManyBody().strength(-70 * roomy))
        .force('collide', forceCollide<GNode>((d) => radius(d.id) + 3))
        .force('x', forceX<GNode>(0).strength(0.02))
        .force('y', forceY<GNode>(0).strength(0.02))
        .stop();
      for (let i = 0; i < 320; i++) sim.tick();
      return done([]);
    }
    return done(clusterLayout(nodes, visible.links, domains, radius, roomy));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layoutKey]);

  const pathIds = pathId ? (pathList?.find((p) => p.id === pathId)?.entries ?? []).filter((id) => visible.entries.some((e) => e.id === id)) : null;
  // A role's path runs through that role's core entries (MODEL.md §7); the rest of its core stays lit around the route.
  const role = pathId ? ROLES.find((r) => r === pathId) : undefined;
  const roleIds = role ? new Set(visible.entries.filter((e) => e.foundation || e.roles.some((r) => r.role === role && r.level === 'core')).map((e) => e.id)) : null;
  // The lifecycle facet on the field map: the entries that act at one stage stay lit, wherever they live.
  const stageIds = stage ? new Set(visible.entries.filter((e) => e.lifecycle.includes(stage as LifecycleStage)).map((e) => e.id)) : null;

  // Dragged positions override the computed layout until the view changes.
  const [dragged, setDragged] = useState<{ key: string; pos: Record<string, Pos> }>({ key: layoutKey, pos: {} });
  const pos = (id: string): Pos => (dragged.key === layoutKey && dragged.pos[id]) || layout.pos[id] || { x: 0, y: 0 };

  return (
    <div className="explorer">
      <Toolbar
        domains={domains}
        lens={lens}
        setParams={setParams}
        pathId={pathId}
        coreCount={roleIds?.size ?? null}
        stage={stage}
        pathList={pathList ?? []}
      />
      <div className="ex-body">
      <Stage
        pathIds={pathIds}
        litIds={roleIds ?? (pathIds ? new Set(pathIds) : stageIds)}
        panelOpen={Boolean(focus && visible.entries.some((e) => e.id === focus))}
        layoutKey={layoutKey}
        entries={visible.entries}
        links={visible.links}
        degree={visible.degree}
        pos={pos}
        radius={layout.radius}
        clusters={layout.clusters}
        onLens={(d) => setParams({ lens: lens === d ? null : d, focus: null, hops: null })}
        domains={domains}
        focus={focus}
        lens={lens}
        onSelect={(id) => setParams({ focus: id })}
        onDrag={(id, p) => setDragged((d) => ({ key: layoutKey, pos: { ...(d.key === layoutKey ? d.pos : {}), [id]: p } }))}
      />
      {focus && visible.entries.some((e) => e.id === focus) && (
        <SidePanel id={focus} hops={hops} setParams={setParams} />
      )}
      </div>
    </div>
  );
}

// ───────────── Clustered layout: one region per domain ─────────────

interface Cluster {
  id: string;
  x: number;
  y: number;
  r: number;
  count: number;
}

/**
 * Entries grouped into one region per domain, so the graph reads as categories first and links second.
 * Regions are packed first, with domains that share many links placed side by side; then each domain's
 * entries settle inside its region by their links within it. Links across domains are drawn, not followed,
 * so they cannot drag a region apart. Deterministic: the same library always draws the same map.
 */
function clusterLayout(nodes: GNode[], edges: Edge[], domains: Domain[], radius: (id: string) => number, roomy: number): Cluster[] {
  const groups = new Map<string, GNode[]>();
  for (const n of nodes) groups.set(n.domainId, [...(groups.get(n.domainId) ?? []), n]);
  const order = [...domains.map((d) => d.id).filter((id) => groups.has(id)), ...[...groups.keys()].filter((id) => !domains.some((d) => d.id === id))];
  const home = new Map(nodes.map((n) => [n.id, n.domainId]));
  const share = new Map<string, number>();
  for (const r of edges) {
    const a = home.get(r.fromId);
    const b = home.get(r.toId);
    if (a && b && a !== b) share.set([a, b].sort().join('|'), (share.get([a, b].sort().join('|')) ?? 0) + 1);
  }
  // 1. Pack the regions. Size follows entry count; shared links pull related domains together.
  type C = SimulationNodeDatum & { id: string; r: number };
  const room = 33 * roomy;
  const cs: C[] = order.map((id, i) => {
    const a = (i / order.length) * Math.PI * 2 - Math.PI / 2;
    return { id, r: Math.sqrt(groups.get(id)!.length) * room + 22, x: Math.cos(a) * 260, y: Math.sin(a) * 260 };
  });
  const most = Math.max(1, ...share.values());
  const ties = [...share.entries()].map(([k, w]) => ({ source: k.split('|')[0]!, target: k.split('|')[1]!, w }));
  const pack = forceSimulation(cs)
    .force('tie', forceLink<C, SimulationLinkDatum<C> & { w: number }>(ties).id((c) => c.id).distance((l) => (l.source as C).r + (l.target as C).r + 40).strength((l) => 0.25 * (l.w / most)))
    .force('collide', forceCollide<C>((c) => c.r + 34).iterations(4))
    .force('x', forceX<C>(0).strength(0.06))
    .force('y', forceY<C>(0).strength(0.06))
    .stop();
  for (let i = 0; i < 400; i++) pack.tick();
  const centre = new Map(cs.map((c) => [c.id, c]));

  // 2. Settle each domain's entries inside its region, on a deterministic spiral start.
  for (const [id, list] of groups) {
    const c = centre.get(id)!;
    list.forEach((n, i) => {
      const a = i * 2.39996;
      const d = 9 * Math.sqrt(i) * roomy;
      n.x = c.x! + Math.cos(a) * d;
      n.y = c.y! + Math.sin(a) * d;
    });
  }
  const inside: SimulationLinkDatum<GNode>[] = edges.filter((r) => home.get(r.fromId) === home.get(r.toId)).map((r) => ({ source: r.fromId, target: r.toId }));
  const at = (n: GNode) => centre.get(n.domainId)!;
  const sim = forceSimulation(nodes)
    .force('link', forceLink<GNode, SimulationLinkDatum<GNode>>(inside).id((d) => d.id).distance(40 * roomy).strength(0.15))
    .force('charge', forceManyBody().strength(-60 * roomy).distanceMax(160 * roomy))
    .force('collide', forceCollide<GNode>((d) => radius(d.id) + 4))
    .force('x', forceX<GNode>((d) => at(d).x!).strength(0.06))
    .force('y', forceY<GNode>((d) => at(d).y!).strength(0.06))
    .stop();
  for (let i = 0; i < 320; i++) {
    sim.tick();
    // Keep every entry within its region.
    for (const n of nodes) {
      const c = at(n);
      const dx = n.x! - c.x!;
      const dy = n.y! - c.y!;
      const max = c.r - radius(n.id) - 12;
      const dist = Math.hypot(dx, dy);
      if (dist > max) {
        n.x = c.x! + (dx / dist) * max;
        n.y = c.y! + (dy / dist) * max;
      }
    }
  }
  // Draw each region snugly around what it actually holds.
  return cs.map((c) => {
    const list = groups.get(c.id)!;
    const reach = Math.max(...list.map((n) => Math.hypot(n.x! - c.x!, n.y! - c.y!) + radius(n.id)));
    return { id: c.id, x: c.x!, y: c.y!, r: Math.min(c.r, reach + 18), count: list.length };
  });
}

// ───────────── Toolbar: mode and path ─────────────

function Toolbar({ domains, lens, setParams, pathId, coreCount, stage, pathList }: { pathId: string | null; coreCount: number | null; stage: string | null; pathList: PathSummary[]; domains: Domain[]; lens: string | null; setParams: (p: Record<string, string | null>) => void }) {
  const lensDomain = lens ? domains.find((d) => d.id === lens) : null;
  const path = pathId ? pathList.find((p) => p.id === pathId) : undefined;
  return (
    <div className="ex-toolbar">
      <div className="ex-row">
        <span className="ex-control">
          <label className="ex-control-label" htmlFor="ex-path">
            Path
          </label>
          <Select
            id="ex-path"
            value={pathId ?? ''}
            options={[{ value: '', label: 'None' }, ...pathList.map((p) => ({ value: p.id, label: p.title }))]}
            onChange={(v) => setParams({ path: v || null, stage: null, focus: null, hops: null })}
          />
        </span>
        <span className="ex-control">
          <label className="ex-control-label" htmlFor="ex-stage">
            Stage
          </label>
          <Select
            id="ex-stage"
            value={stage ?? ''}
            options={[{ value: '', label: 'All' }, ...LIFECYCLE.map((u) => ({ value: u.id, label: u.name }))]}
            onChange={(v) => setParams({ stage: v || null, path: null, focus: null, hops: null })}
          />
        </span>
        {path && (
          <span className="ex-lens">
            {path.steps} steps{coreCount !== null && <> through {coreCount} core entries</>}
            <Link className="btn btn-quiet btn-sm" href={`/paths/${path.id}`}>
              Walk the path <Icon name="chevron" />
            </Link>
          </span>
        )}
        {lensDomain && (
          <span className="ex-lens">
            Showing <b>{lensDomain.name}</b> and its neighbours
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => setParams({ lens: null, focus: null, hops: null })}>
              <Icon name="close" /> All domains
            </button>
          </span>
        )}
      </div>
    </div>
  );
}

// ───────────── Stage: the graph itself ─────────────

/** Names shown per domain at overview zoom, and the zoom past which every name may show. */
const LABELS_PER_DOMAIN = 4;
const OVERVIEW_ZOOM = 1.3;

function Stage({
  pathIds,
  litIds,
  panelOpen,
  layoutKey,
  entries,
  links,
  degree,
  pos,
  radius,
  clusters,
  onLens,
  domains,
  focus,
  lens,
  onSelect,
  onDrag,
}: {
  pathIds: string[] | null;
  /** Entries that stay lit while a path or stage is chosen; the rest dim. */
  litIds: Set<string> | null;
  panelOpen: boolean;
  layoutKey: string;
  entries: ModelGraph['entries'];
  links: Edge[];
  degree: Map<string, number>;
  pos: (id: string) => Pos;
  radius: (id: string) => number;
  clusters: Cluster[];
  onLens: (domainId: string) => void;
  domains: Domain[];
  focus: string | null;
  lens: string | null;
  onSelect: (id: string | null) => void;
  onDrag: (id: string, p: Pos) => void;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ x: 0, y: 0, k: 1 });
  const [hover, setHover] = useState<{ id: string; x: number; y: number } | null>(null);
  const gesture = useRef<{ kind: 'pan' | 'node'; id?: string; sx: number; sy: number; tx: number; ty: number; moved: boolean } | null>(null);
  const byDomain = new Map(domains.map((d) => [d.id, d]));
  const title = new Map(entries.map((e) => [e.id, e.title]));

  const fit = () => {
    const el = stage.current;
    if (!el || !entries.length) return;
    const target = pathIds?.length ? entries.filter((e) => pathIds.includes(e.id)) : entries;
    const xs = target.map((e) => pos(e.id).x);
    const ys = target.map((e) => pos(e.id).y);
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const pad = 70;
    // The side panel covers the right of the canvas; fit into the space that is actually visible.
    const usable = el.clientWidth - (panelOpen && el.clientWidth > 860 ? PANEL_SPACE : 0);
    const k = clampK(Math.min((usable - pad * 2) / Math.max(1, x1 - x0), (el.clientHeight - pad * 2) / Math.max(1, y1 - y0), 1.6));
    setT({ k, x: usable / 2 - ((x0 + x1) / 2) * k, y: el.clientHeight / 2 - ((y0 + y1) / 2) * k });
  };
  // Re-fit whenever the visible graph changes or the panel opens or closes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(fit, [layoutKey, panelOpen, pathIds?.join(',')]);

  // Keep the focused entry in view when it is chosen from search or the side panel.
  useEffect(() => {
    const el = stage.current;
    if (!focus || !el) return;
    const p = pos(focus);
    const sx = p.x * t.k + t.x;
    const sy = p.y * t.k + t.y;
    if (sx < 40 || sy < 40 || sx > el.clientWidth - PANEL_SPACE - 20 || sy > el.clientHeight - 40) {
      setT((cur) => ({ ...cur, x: (el.clientWidth - PANEL_SPACE) / 2 - p.x * cur.k, y: el.clientHeight / 2 - p.y * cur.k }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus]);

  const zoomBy = (f: number, cx?: number, cy?: number) => {
    const el = stage.current;
    if (!el) return;
    const mx = cx ?? el.clientWidth / 2;
    const my = cy ?? el.clientHeight / 2;
    setT((cur) => {
      const k = clampK(cur.k * f);
      return { k, x: mx - (mx - cur.x) * (k / cur.k), y: my - (my - cur.y) * (k / cur.k) };
    });
  };

  // Non-passive wheel listener so the page does not scroll while zooming the graph.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomBy(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // The overview names only the most connected entries in each domain (the rest show on zoom or hover).
  const overview = useMemo(() => new Set([...topPerGroup(entries, (e) => e.domainId, (e) => degree.get(e.id) ?? 0, LABELS_PER_DOMAIN)].map((e) => e.id)), [entries, degree]);
  const active = hover?.id ?? focus;
  const home = new Map(entries.map((e) => [e.id, e.domainId]));
  const activeHome = active ? home.get(active) : undefined;
  const neighbours = new Set<string>();
  if (active) for (const r of links) {
    if (r.fromId === active) neighbours.add(r.toId);
    if (r.toId === active) neighbours.add(r.fromId);
  }
  // Labels follow the shared map rule (lib/labels.ts). At overview zoom only the most connected entries in
  // each domain are named; zooming in, pointing, selecting, or following a path names the rest. Labels skip
  // any spot that would cover a domain heading or another label. Hovering reveals any hidden name.
  const onPath = new Set(pathIds ?? []);
  const shown = t.k > OVERVIEW_ZOOM ? entries : entries.filter((e) => e.id === active || neighbours.has(e.id) || onPath.has(e.id) || overview.has(e.id));
  const headings: Box[] = clusters.map((c) => {
    const w = (byDomain.get(c.id)?.name ?? c.id).length * 9 + 40;
    const cx = c.x * t.k + t.x;
    const cy = (c.y - c.r) * t.k + t.y - 12;
    return [cx - w / 2, cy - 10, cx + w / 2, cy + 8];
  });
  const labelled = new Set(
    [
      ...placeLabels(shown, {
        priority: (e) => (e.id === active ? 1e6 : neighbours.has(e.id) ? 1e5 : onPath.has(e.id) ? 1e4 : 0) + (degree.get(e.id) ?? 0),
        // Domain headings and other names are obstacles; the dense clusters' small dots are not, or nothing would fit.
        obstacles: headings,
        always: (e) => e.id === active,
        box: (e) => {
          const p = pos(e.id);
          const w = e.title.length * 6.4 + 8;
          const cx = p.x * t.k + t.x;
          const cy = p.y * t.k + t.y + radius(e.id) * t.k + 10;
          return [cx - w / 2, cy - 8, cx + w / 2, cy + 8];
        },
      }),
    ].map((e) => e.id),
  );
  const showLabel = (id: string) => labelled.has(id);
  const pathSet = new Set(pathIds ?? []);
  const dim = (id: string) => (active ? id !== active && !neighbours.has(id) : litIds ? !litIds.has(id) : false);
  const [edgeHover, setEdgeHover] = useState<{ id: string; x: number; y: number } | null>(null);
  const edgeById = new Map(links.map((r) => [r.id, r]));

  const onPointerDown = (e: React.PointerEvent, id?: string) => {
    e.stopPropagation();
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    gesture.current = { kind: id ? 'node' : 'pan', id, sx: e.clientX, sy: e.clientY, tx: t.x, ty: t.y, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const g = gesture.current;
    if (!g) return;
    const dx = e.clientX - g.sx;
    const dy = e.clientY - g.sy;
    if (Math.hypot(dx, dy) > 3) g.moved = true;
    if (g.kind === 'pan') setT((cur) => ({ ...cur, x: g.tx + dx, y: g.ty + dy }));
    else if (g.id && g.moved) {
      const r = stage.current!.getBoundingClientRect();
      onDrag(g.id, { x: (e.clientX - r.left - t.x) / t.k, y: (e.clientY - r.top - t.y) / t.k });
    }
  };
  const onPointerUp = () => {
    const g = gesture.current;
    gesture.current = null;
    if (!g || g.moved) return;
    onSelect(g.kind === 'node' ? g.id! : null);
  };

  return (
    <div className="ex-stage" ref={stage}>
      <svg
        className="ex-svg"
        role="img"
        aria-label={`Graph of ${entries.length} entries and ${links.length} connections${lens ? '' : ', grouped by domain'}. Use the header search or the side panel to move between entries.`}
        onPointerDown={(e) => onPointerDown(e)}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={() => setHover(null)}
      >
        <g transform={`translate(${t.x},${t.y}) scale(${t.k})`}>
          <g className="ex-regions">
            {clusters.map((c) => (
              <circle
                key={c.id}
                cx={c.x}
                cy={c.y}
                r={c.r}
                className={`ex-region ${(lens && c.id !== lens) || (activeHome && activeHome !== c.id) ? 'quiet' : ''}`}
                style={{ '--dc': domainColor(byDomain.get(c.id)) } as React.CSSProperties}
              />
            ))}
          </g>
          <g className="ex-edges">
            {links.map((r) => {
              const a = pos(r.fromId);
              const b = pos(r.toId);
              const hot = (active && (r.fromId === active || r.toId === active)) || edgeHover?.id === r.id;
              const faint = active
                ? !hot
                : pathIds
                  ? !(pathSet.has(r.fromId) && pathSet.has(r.toId))
                  : false;
              return (
                <g key={r.id}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    className={`${r.type === 'confused_with' ? 'confused' : ''} ${!clusters.length ? '' : home.get(r.fromId) !== home.get(r.toId) ? 'cross' : 'within'} ${hot ? 'hot' : faint ? 'faint' : ''}`}
                    style={{ strokeWidth: (hot ? 1.8 : 1) / t.k, ...(clusters.length && !hot && home.get(r.fromId) === home.get(r.toId) ? { stroke: domainColor(byDomain.get(home.get(r.fromId)!)) } : {}) }}
                  />
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    className="ex-edge-hit"
                    style={{ strokeWidth: 10 / t.k }}
                    onPointerEnter={(ev) => {
                      const rect = stage.current!.getBoundingClientRect();
                      setEdgeHover({ id: r.id, x: ev.clientX - rect.left, y: ev.clientY - rect.top });
                    }}
                    onPointerLeave={() => setEdgeHover(null)}
                  />
                </g>
              );
            })}
          </g>
          {pathIds && pathIds.length > 1 && (
            <polyline
              className="ex-path"
              points={pathIds.map((id) => `${pos(id).x},${pos(id).y}`).join(' ')}
              style={{ strokeWidth: 3 / t.k }}
            />
          )}
          <g className="ex-nodes">
            {entries.map((e) => {
              const p = pos(e.id);
              const d = byDomain.get(e.domainId);
              const isFocus = e.id === focus;
              const outside = lens && e.domainId !== lens;
              return (
                <g
                  key={e.id}
                  className={`ex-node ${dim(e.id) ? 'dim' : ''} ${isFocus ? 'focus' : ''} ${outside ? 'outside' : ''}`}
                  transform={`translate(${p.x},${p.y})`}
                  onPointerDown={(ev) => onPointerDown(ev, e.id)}
                  onPointerEnter={(ev) => {
                    const r = stage.current!.getBoundingClientRect();
                    setHover({ id: e.id, x: ev.clientX - r.left, y: ev.clientY - r.top });
                  }}
                  onPointerLeave={() => setHover(null)}
                >
                  <circle r={radius(e.id) + 8 / t.k} className="ex-hit" />
                  <circle r={radius(e.id)} style={{ fill: domainColor(d) }} />
                  {pathSet.has(e.id) && (
                    <g transform={`translate(${radius(e.id) * 0.9},${-radius(e.id) * 0.9}) scale(${1 / t.k})`} className="ex-step">
                      <circle r={8} />
                      <text dy={3.5}>{pathIds!.indexOf(e.id) + 1}</text>
                    </g>
                  )}
                </g>
              );
            })}
          </g>
          <g className="ex-labels" aria-hidden="true">
            {entries.map((e) => {
              if (!showLabel(e.id)) return null;
              const p = pos(e.id);
              return (
                <text key={e.id} x={p.x} y={p.y + radius(e.id) + 11 / t.k} className={dim(e.id) ? 'dim' : undefined} style={{ fontSize: 11.5 / t.k }}>
                  {e.title}
                </text>
              );
            })}
          </g>
          <g className="ex-region-labels">
            {clusters.map((c) => {
              const d = byDomain.get(c.id);
              return (
                <g
                  key={c.id}
                  className={`ex-region-label ${lens === c.id ? 'on' : ''} ${(lens && c.id !== lens) || (activeHome && activeHome !== c.id) ? 'quiet' : ''}`}
                  transform={`translate(${c.x},${c.y - c.r}) scale(${1 / t.k})`}
                  role="button"
                  tabIndex={0}
                  aria-label={lens === c.id ? `Show every domain again` : `Show only ${d?.name ?? c.id} and its neighbours`}
                  onPointerDown={(ev) => ev.stopPropagation()}
                  onPointerUp={(ev) => ev.stopPropagation()}
                  onClick={() => onLens(c.id)}
                  onKeyDown={(ev) => (ev.key === 'Enter' || ev.key === ' ') && (ev.preventDefault(), onLens(c.id))}
                  style={{ '--dc': domainColor(d) } as React.CSSProperties}
                >
                  <text y={-8}>
                    <tspan className="ex-region-name">{d?.name ?? c.id}</tspan>
                    <tspan className="ex-region-n" dx={6}>
                      {c.count}
                    </tspan>
                  </text>
                </g>
              );
            })}
          </g>
        </g>
      </svg>

      {edgeHover && !hover && edgeById.get(edgeHover.id) && (() => {
        const r = edgeById.get(edgeHover.id)!;
        return (
          <div className="ex-tip ex-tip-edge" style={{ left: edgeHover.x + 14, top: edgeHover.y + 14 }} aria-hidden="true">
            <b>
              {title.get(r.fromId)} <span className="ex-tip-rel">{RELATION_LABEL[r.type].out.toLowerCase()}</span> {title.get(r.toId)}
            </b>
            <span>
              {r.note}
            </span>
          </div>
        );
      })()}
      {hover && (
        <div className="ex-tip" style={{ left: hover.x + 14, top: hover.y + 14 }} aria-hidden="true">
          <b>{title.get(hover.id)}</b>
          <span>
            {byDomain.get(entries.find((e) => e.id === hover.id)?.domainId ?? '')?.name} · {degree.get(hover.id) ?? 0} connections
          </span>
        </div>
      )}

      <div className="ex-status">
        {entries.length} entries · {links.length} connections
        <span className="ex-key">
          <i /> link <i className="dash" /> often confused with
        </span>
        <span className="ex-hint-inline">Hover a line to see why two ideas connect</span>
      </div>
      <div className="ex-zoom" role="group" aria-label="Zoom">
        <button type="button" className="btn btn-sm" aria-label="Zoom in" onClick={() => zoomBy(1.3)}>
          <Icon name="plus" />
        </button>
        <button type="button" className="btn btn-sm" aria-label="Zoom out" onClick={() => zoomBy(1 / 1.3)}>
          <span aria-hidden="true" style={{ fontSize: 16, lineHeight: 1 }}>−</span>
        </button>
        <button type="button" className="btn btn-sm" onClick={fit}>
          Fit
        </button>
      </div>
    </div>
  );
}

// ───────────── Side panel for the selected entry ─────────────

function SidePanel({ id, hops, setParams }: { id: string; hops: number; setParams: (p: Record<string, string | null>) => void }) {
  const { data } = useQuery<AssetDetail>(`/assets/${id}`);
  const a = data?.id === id ? data : undefined;
  return (
    <aside className="ex-panel" aria-label="Selected entry">
      <div className="ex-panel-head">
        <span className="seg" role="group" aria-label="Neighbourhood">
          {[
            [0, 'All'],
            [1, '1 hop'],
            [2, '2 hops'],
          ].map(([n, label]) => (
            <button key={n} type="button" aria-pressed={hops === n} onClick={() => setParams({ hops: n ? String(n) : null })}>
              {label}
            </button>
          ))}
        </span>
        <button type="button" className="btn btn-quiet btn-sm" aria-label="Clear selection" onClick={() => setParams({ focus: null, hops: null })}>
          <Icon name="close" />
        </button>
      </div>
      {!a ? (
        <Skeleton rows={4} />
      ) : (
        <>
          <h2 className="ex-panel-title">{a.title}</h2>
          <div className="ex-panel-chips">
            <TypeTag type={a.type} />
            <DomainTag id={a.domainId} />
          </div>
          <p className="ex-panel-summary">{a.definition}</p>
          <AuthorityBadge authority={a.authority} />
          <div className="ex-panel-actions">
            <Link className="btn btn-primary btn-sm" href={`/asset/${a.id}`}>
              Open entry
            </Link>
            <Link className="btn btn-sm" href={libraryHref({ sel: a.id })}>
              Show in library
            </Link>
          </div>
          <h3 className="ex-panel-sub">Connections {a.related.length}</h3>
          <ul className="ex-neighbours">
            {a.related.map((r) => (
              <li key={r.relationId}>
                <button type="button" onClick={() => setParams({ focus: r.asset.id })}>
                  <span className="rel">
                    {r.label}
                  </span>
                  <span className="name">{r.asset.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </aside>
  );
}

