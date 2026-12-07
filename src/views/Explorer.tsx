import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useQuery } from '../lib/api.ts';
import { INLINE_LAYOUT_MAX, computeLayout, nodeRadius, type Cluster, type Layout, type LayoutInput, type Pos } from '../lib/graphLayout.ts';
import { libraryHref, navigate, useLocation } from '../lib/router.ts';
import { Icon } from '../components/Icon.tsx';
import { placeLabels, topPerGroup, type Box } from '../lib/labels.ts';
import { AuthorityBadge, DomainTag, ErrorNotice, Link, Select, Skeleton, TypeTag, domainColor, useMeta } from '../components/ui.tsx';
import { RELATION_LABEL, type AssetDetail, type Domain, type ModelGraph, type PathSummary } from '../../shared/vocab.ts';
import { LIFECYCLE } from '../../shared/framework.ts';
import { ROLES, type LifecycleStage } from '../../shared/vocab.ts';

type Edge = ModelGraph['relations'][number];

// ── Layout: cached per view; large graphs computed in a worker so the page never freezes ──
const LAYOUT_CACHE_MAX = 24;
const layouts = new Map<string, Layout>();
const remember = (key: string, layout: Layout) => {
  layouts.set(key, layout);
  for (const k of layouts.keys()) if (layouts.size > LAYOUT_CACHE_MAX) layouts.delete(k);
  return layout;
};
let worker: Worker | null | undefined;
/** Layouts posted to the worker: who waits for each, and its input (kept for the main-thread fallback). */
const waiting = new Map<string, Array<(l: Layout) => void>>();
const pendingInput = new Map<string, LayoutInput>();

function layoutInWorker(key: string, input: LayoutInput): Promise<Layout> {
  if (worker === undefined) {
    try {
      worker = new Worker(new URL('../lib/graphLayout.worker.ts', import.meta.url), { type: 'module' });
      worker.onmessage = (e: MessageEvent<{ key: string; layout: Layout }>) => {
        waiting.get(e.data.key)?.forEach((done) => done(e.data.layout));
        waiting.delete(e.data.key);
        pendingInput.delete(e.data.key);
      };
      // If the worker cannot run, every pending layout falls back to the main thread.
      worker.onerror = () => {
        worker = null;
        for (const [k, list] of waiting) list.forEach((done) => done(computeLayout(pendingInput.get(k)!)));
        waiting.clear();
        pendingInput.clear();
      };
    } catch {
      worker = null;
    }
  }
  if (!worker) return Promise.resolve(computeLayout(input));
  return new Promise((done) => {
    const list = waiting.get(key);
    if (list) return void list.push(done);
    waiting.set(key, [done]);
    pendingInput.set(key, input);
    worker!.postMessage({ key, input });
  });
}

/** The layout for this view, or undefined while a large one is still being computed off the main thread. */
function useGraphLayout(key: string, input: () => LayoutInput, size: number): Layout | undefined {
  const inline = useMemo(
    () => (layouts.get(key) ?? (size <= INLINE_LAYOUT_MAX ? remember(key, computeLayout(input())) : undefined)),
    // `key` captures everything the layout depends on
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  );
  const [done, setDone] = useState<{ key: string; layout: Layout } | null>(null);
  useEffect(() => {
    if (inline) return;
    let live = true;
    void layoutInWorker(key, input()).then((layout) => {
      remember(key, layout);
      if (live) setDone({ key, layout });
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, inline]);
  return inline ?? (done?.key === key ? done.layout : undefined);
}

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
  // Trial (owner to decide which stays): `layout=bands` draws each domain as a horizontal band, two per row.
  const bands = params.get('layout') === 'bands';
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
  const layoutKey = `${visible.entries.map((e) => e.id).join(',')}|${visible.links.length}|${grouped}|${bands}|${domains.map((d) => d.id).join(',')}`;
  const layout = useGraphLayout(
    layoutKey,
    () => ({
      nodes: visible.entries.map((e) => ({ id: e.id, domainId: e.domainId })),
      links: visible.links.map((r) => ({ fromId: r.fromId, toId: r.toId })),
      degree: Object.fromEntries(visible.degree),
      domainOrder: domains.map((d) => d.id),
      grouped,
      bands,
    }),
    visible.entries.length,
  );
  const radius = (id: string) => nodeRadius(visible.degree.get(id) ?? 0);

  const pathIds = pathId ? (pathList?.find((p) => p.id === pathId)?.entries ?? []).filter((id) => visible.entries.some((e) => e.id === id)) : null;
  // A role's path runs through that role's core entries (MODEL.md §7); the rest of its core stays lit around the route.
  const role = pathId ? ROLES.find((r) => r === pathId) : undefined;
  const roleIds = role ? new Set(visible.entries.filter((e) => e.foundation || e.roles.some((r) => r.role === role && r.level === 'core')).map((e) => e.id)) : null;
  // The lifecycle facet on the field map: the entries that act at one stage stay lit, wherever they live.
  const stageIds = stage ? new Set(visible.entries.filter((e) => e.lifecycle.includes(stage as LifecycleStage)).map((e) => e.id)) : null;

  // Dragged positions override the computed layout until the view changes.
  const [dragged, setDragged] = useState<{ key: string; pos: Record<string, Pos> }>({ key: layoutKey, pos: {} });
  const pos = (id: string): Pos => (dragged.key === layoutKey && dragged.pos[id]) || layout?.pos[id] || { x: 0, y: 0 };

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
        bands={bands}
      />
      <div className="ex-body">
      {/* While a large layout computes off the main thread, the empty stage holds the same box, so nothing shifts. */}
      {!layout ? (
        <div className="ex-stage" aria-busy="true" aria-label="Laying out the map" />
      ) : (
      <Stage
        pathIds={pathIds}
        litIds={roleIds ?? (pathIds ? new Set(pathIds) : stageIds)}
        panelOpen={Boolean(focus && visible.entries.some((e) => e.id === focus))}
        layoutKey={layoutKey}
        entries={visible.entries}
        links={visible.links}
        degree={visible.degree}
        pos={pos}
        radius={radius}
        clusters={layout.clusters}
        onLens={(d) => setParams({ lens: lens === d ? null : d, focus: null, hops: null })}
        domains={domains}
        focus={focus}
        lens={lens}
        onSelect={(id) => setParams({ focus: id })}
        onDrag={(id, p) => setDragged((d) => ({ key: layoutKey, pos: { ...(d.key === layoutKey ? d.pos : {}), [id]: p } }))}
      />
      )}
      {focus && visible.entries.some((e) => e.id === focus) && (
        <SidePanel id={focus} hops={hops} setParams={setParams} />
      )}
      </div>
    </div>
  );
}

// ───────────── Toolbar: mode and path ─────────────

function Toolbar({ domains, lens, setParams, pathId, coreCount, stage, pathList, bands }: { bands: boolean; pathId: string | null; coreCount: number | null; stage: string | null; pathList: PathSummary[]; domains: Domain[]; lens: string | null; setParams: (p: Record<string, string | null>) => void }) {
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
        <span className="ex-control">
          <label className="ex-control-label" htmlFor="ex-layout">
            Layout
          </label>
          <Select
            id="ex-layout"
            value={bands ? 'bands' : ''}
            options={[
              { value: '', label: 'Regions' },
              { value: 'bands', label: 'Bands (trial)' },
            ]}
            onChange={(v) => setParams({ layout: v || null })}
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
            {clusters.map((c) => {
              const props = {
                className: `ex-region ${c.w ? 'band' : ''} ${(lens && c.id !== lens) || (activeHome && activeHome !== c.id) ? 'quiet' : ''}`,
                style: { '--dc': domainColor(byDomain.get(c.id)) } as React.CSSProperties,
              };
              return c.w && c.h ? (
                <rect key={c.id} x={c.x - c.w / 2} y={c.y - c.h / 2} width={c.w} height={c.h} rx={10} {...props} />
              ) : (
                <circle key={c.id} cx={c.x} cy={c.y} r={c.r} {...props} />
              );
            })}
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

