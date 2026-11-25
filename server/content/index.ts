// Assembles the starter library into the same bundle format used for import/export,
// so seeding and restoring share one validated code path.
import { assets as placeholders } from './assets.ts';
import { domains, sources } from './sources.ts';
import { relations as placeholderRelations } from './relations.ts';
import { DOMAIN_CONTENT } from './entries/index.ts';
import { paths } from './paths.ts';
import { subdomains } from './subdomains.ts';
import type { LibraryBundle } from '../library.ts';
import { PLACEMENT } from '../../shared/framework.ts';

/** Every starter entry and relation: the placeholder fixtures, then each domain's real content in framework order. */
export const assets = [...placeholders, ...DOMAIN_CONTENT.flatMap((c) => c.entries)];
export const relations = [...placeholderRelations, ...DOMAIN_CONTENT.flatMap((c) => c.relations)];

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
    version: 3,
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
        // The framework is the only source of an entry's home (one concept, one home).
        domainId,
        definition: a.definition,
        explanation: a.explanation,
        use: a.use,
        example: a.example,
        scopeNote: a.scopeNote,
        watchOut: a.watchOut,
        aliases: a.aliases,
        authority: a.authority,
        roles: a.roles,
        foundation: a.foundation ?? false,
        lifecycle: a.lifecycle,
        reviewed: a.reviewed,
        history: a.history,
        status: 'published' as const,
        sources: a.sources.map(([sourceId, note, section]) => ({ sourceId, note, section })),
      };
    }),
    relations: relations.map(([fromId, type, toId, note]) => ({
      id: `${fromId}--${type}--${toId}`,
      fromId,
      toId,
      type,
      note,
      origin: 'starter' as const,
      createdAt: STARTER_DATE,
    })),
    saved: [],
    paths: paths.map((p) => ({ id: p.id, title: p.title, summary: p.summary, steps: p.steps.map(([assetId, note]) => ({ assetId, note })) })),
    subdomains: subdomains.map((s, i) => ({ id: s.id, domainId: s.domainId, name: s.name, position: i })),
    classification: subdomains.flatMap((s) => s.entries.map((assetId) => ({ assetId, subdomainId: s.id }))),
  };
}
