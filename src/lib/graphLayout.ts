// The Explorer's map layout: pure and deterministic, so it runs the same on the main thread (small graphs) or in
// a worker (src/lib/graphLayout.worker.ts, large ones). Input and output are plain data, so they cross postMessage.
import { forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY, type SimulationLinkDatum, type SimulationNodeDatum } from 'd3-force';

export interface Pos {
  x: number;
  y: number;
}
export interface Cluster {
  id: string;
  x: number;
  y: number;
  r: number;
  count: number;
  /** Set for a band (a rectangle centred on x, y; r is half its height): the trial "bands" layout. */
  w?: number;
  h?: number;
}
export interface LayoutInput {
  /** In draw order (the Explorer sorts by title); the order seeds the simulation, so it is part of the result. */
  nodes: Array<{ id: string; domainId: string }>;
  links: Array<{ fromId: string; toId: string }>;
  /** Link count per entry id. */
  degree: Record<string, number>;
  /** Domain ids in framework order; regions are packed in this order. */
  domainOrder: string[];
  grouped: boolean;
  /** Trial: one horizontal band per domain, two bands per row, instead of packed circular regions. */
  bands?: boolean;
}
export interface Layout {
  pos: Record<string, Pos>;
  clusters: Cluster[];
}

interface GNode extends SimulationNodeDatum {
  id: string;
  domainId: string;
}

/** Node radius from its link count; the Stage draws with the same function. */
export const nodeRadius = (degree: number) => 4 + Math.sqrt(degree) * 1.8;

/**
 * Graphs up to this size lay out on the main thread (a lens or a neighbourhood: tens of milliseconds even on a
 * slow phone, and no flash of an empty stage); larger ones go to the worker so the page stays responsive.
 */
export const INLINE_LAYOUT_MAX = 120;

export function computeLayout(input: LayoutInput): Layout {
  const radius = (id: string) => nodeRadius(input.degree[id] ?? 0);
  const nodes: GNode[] = input.nodes.map((n) => ({ id: n.id, domainId: n.domainId }));
  // Small graphs get more space per node, so their labels can breathe.
  const roomy = nodes.length < 70 ? 1.9 : 1;
  let clusters: Cluster[] = [];
  if (!input.grouped) {
    const links: SimulationLinkDatum<GNode>[] = input.links.map((r) => ({ source: r.fromId, target: r.toId }));
    const sim = forceSimulation(nodes)
      .force('link', forceLink<GNode, SimulationLinkDatum<GNode>>(links).id((d) => d.id).distance(46 * roomy).strength(0.18))
      .force('charge', forceManyBody().strength(-70 * roomy))
      .force('collide', forceCollide<GNode>((d) => radius(d.id) + 3))
      .force('x', forceX<GNode>(0).strength(0.02))
      .force('y', forceY<GNode>(0).strength(0.02))
      .stop();
    for (let i = 0; i < 320; i++) sim.tick();
  } else if (input.bands) {
    clusters = bandLayout(nodes, input.domainOrder);
  } else {
    clusters = clusterLayout(nodes, input.links, input.domainOrder, radius, roomy);
  }
  const pos: Record<string, Pos> = {};
  for (const n of nodes) pos[n.id] = { x: n.x ?? 0, y: n.y ?? 0 };
  return { pos, clusters };
}

/** Band geometry: width of a band, gap between bands, and the grid cell each entry occupies inside one. */
const BAND_W = 640;
const BAND_GAP = 56;
const CELL_W = 64;
const CELL_H = 46;
const BAND_PAD = 36;

/**
 * Trial layout: one horizontal band per domain, two bands per row in framework order. Inside a band, entries
 * sit on a fixed grid in title order (the input order), so every entry has one home and the same library always
 * draws the same map. Bands in one row share the taller one's height, so rows line up.
 */
function bandLayout(nodes: GNode[], domainOrder: string[]): Cluster[] {
  const groups = new Map<string, GNode[]>();
  for (const n of nodes) groups.set(n.domainId, [...(groups.get(n.domainId) ?? []), n]);
  const order = [...domainOrder.filter((id) => groups.has(id)), ...[...groups.keys()].filter((id) => !domainOrder.includes(id))];
  const perRow = Math.floor((BAND_W - BAND_PAD * 2) / CELL_W) + 1;
  const heightOf = (id: string) => Math.ceil(groups.get(id)!.length / perRow) * CELL_H + BAND_PAD;
  // Centre the grid across the band's width.
  const inset = (BAND_W - (perRow - 1) * CELL_W) / 2;
  const bands: Cluster[] = [];
  let top = 0;
  for (let i = 0; i < order.length; i += 2) {
    const row = order.slice(i, i + 2);
    const h = Math.max(...row.map(heightOf));
    row.forEach((id, col) => {
      const x0 = col * (BAND_W + BAND_GAP);
      groups.get(id)!.forEach((n, k) => {
        n.x = x0 + inset + (k % perRow) * CELL_W;
        n.y = top + BAND_PAD + Math.floor(k / perRow) * CELL_H;
      });
      bands.push({ id, x: x0 + BAND_W / 2, y: top + h / 2, r: h / 2, w: BAND_W, h, count: groups.get(id)!.length });
    });
    top += h + BAND_GAP;
  }
  return bands;
}

/**
 * Entries grouped into one region per domain, so the graph reads as categories first and links second.
 * Regions are packed first, with domains that share many links placed side by side; then each domain's
 * entries settle inside its region by their links within it. Links across domains are drawn, not followed,
 * so they cannot drag a region apart. Deterministic: the same library always draws the same map.
 */
function clusterLayout(nodes: GNode[], edges: LayoutInput['links'], domainOrder: string[], radius: (id: string) => number, roomy: number): Cluster[] {
  const groups = new Map<string, GNode[]>();
  for (const n of nodes) groups.set(n.domainId, [...(groups.get(n.domainId) ?? []), n]);
  const order = [...domainOrder.filter((id) => groups.has(id)), ...[...groups.keys()].filter((id) => !domainOrder.includes(id))];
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
