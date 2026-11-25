// Assembles the starter library into the same bundle format used for import/export,
// so seeding and restoring share one validated code path.
import { assets } from './assets.ts';
import { domains, sources } from './sources.ts';
import { relations } from './relations.ts';
import { paths } from './paths.ts';
import { subdomains } from './subdomains.ts';
import { purposes } from './purposes.ts';
import type { LibraryBundle } from '../library.ts';
import { PLACEMENT } from '../../shared/framework.ts';

/** Fixed timestamp keeps the starter library byte-for-byte deterministic. */
export const STARTER_DATE = '2026-01-01T00:00:00.000Z';

function home(id: string): string {
  const p = PLACEMENT.get(id);
  if (!p) throw new Error(`Starter entry "${id}" has no place in the framework (shared/framework.ts)`);
  return p.domainId;
}

export function starterBundle(): LibraryBundle {
  return {
    format: 'drm-library',
    version: 2,
    domains: domains.map((d, i) => ({ ...d, position: i })),
    sources: sources.map((s) => ({ ...s })),
    assets: assets.map((a) => {
      const domainId = home(a.id);
      return {
        id: a.id,
        origin: 'starter' as const,
        createdAt: STARTER_DATE,
        updatedAt: STARTER_DATE,
        title: a.title,
        type: a.type,
        // The framework is the only source of an entry's home; secondary domains never repeat it.
        domainId,
        secondaryDomainIds: (a.also ?? []).filter((d) => d !== domainId),
        summary: a.summary,
        what: a.what,
        spot: a.spot,
        use: a.use,
        transfer: a.transfer,
        watchOut: a.watchOut,
        depth: a.depth,
        cardWhen: a.card?.[0],
        cardHow: a.card?.[1],
        aliases: a.aliases,
        evidence: a.evidence,
        status: 'published' as const,
        sources: a.sources.map(([sourceId, note]) => ({ sourceId, note })),
      };
    }),
    relations: relations.map(([fromId, type, toId, basis, note]) => ({
      id: `${fromId}--${type}--${toId}`,
      fromId,
      toId,
      type,
      basis,
      note,
      origin: 'starter' as const,
      createdAt: STARTER_DATE,
    })),
    saved: [],
    paths: paths.map((p) => ({ id: p.id, title: p.title, summary: p.summary, steps: p.steps.map(([assetId, note]) => ({ assetId, note })) })),
    subdomains: subdomains.map((s, i) => ({ id: s.id, domainId: s.domainId, name: s.name, position: i })),
    classification: subdomains.flatMap((s) => s.entries.map((assetId) => ({ assetId, subdomainId: s.id }))),
    purposes: purposes.map((p, i) => ({ id: p.id, name: p.name, question: p.question, position: i })),
    purposeOf: purposes.flatMap((p) => p.entries.map((assetId) => ({ assetId, purposeId: p.id }))),
  };
}
