import type { RelationBasis, RelationType } from '../../shared/schema.ts';

/** [from, type, to, basis, why this connection matters] */
export type StarterRelation = [string, RelationType, string, RelationBasis, string];

// PLACEHOLDER (Phase 0): one directed analogy link, so the connection views and their journeys have something to draw.
export const relations: StarterRelation[] = [
  ['placeholder-technique', 'builds_on', 'placeholder-concept', 'analogy', 'Placeholder link: shows how a connection and its reason appear.'],
];
