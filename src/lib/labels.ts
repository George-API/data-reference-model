// Label placement for graph views (the Explorer today): one rule, so every map reads the same way.
// Overview shows only the most connected names; zooming in, pointing, or selecting reveals the rest.
// Labels go on greedily by priority and skip any spot that would overlap text or a node.

/** A screen-space rectangle: [left, top, right, bottom]. */
export type Box = [number, number, number, number];

export const overlaps = (a: Box, b: Box) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];

/** The n highest-scoring items in each group: the overview's "most connected" set, kept fair across groups. */
export function topPerGroup<T>(items: Iterable<T>, group: (x: T) => string, score: (x: T) => number, n: number): Set<T> {
  const byGroup = new Map<string, T[]>();
  for (const x of items) byGroup.set(group(x), [...(byGroup.get(group(x)) ?? []), x]);
  const out = new Set<T>();
  for (const list of byGroup.values()) list.sort((a, b) => score(b) - score(a)).slice(0, n).forEach((x) => out.add(x));
  return out;
}

/**
 * Place labels greedily, highest priority first; a label that would overlap anything already placed is
 * skipped, unless `always` says it must show (the selected entry).
 */
export function placeLabels<T>(candidates: Iterable<T>, opts: { priority: (x: T) => number; box: (x: T) => Box; obstacles?: Box[]; always?: (x: T) => boolean }): Set<T> {
  const taken = [...(opts.obstacles ?? [])];
  const placed = new Set<T>();
  for (const x of [...candidates].sort((a, b) => opts.priority(b) - opts.priority(a))) {
    const box = opts.box(x);
    if (!opts.always?.(x) && taken.some((b) => overlaps(box, b))) continue;
    taken.push(box);
    placed.add(x);
  }
  return placed;
}
