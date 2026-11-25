import type { RelationType } from '../../shared/schema.ts';

/** [from, type, to, why this connection matters]. Stored once, on side A (docs/MODEL.md §5). */
export type StarterRelation = [string, RelationType, string, string];

// PLACEHOLDER: one directed link, so the connection views and their journeys have something to draw.
export const relations: StarterRelation[] = [
  ['placeholder-technique', 'requires', 'placeholder-concept', 'Placeholder link: shows how a connection and its reason appear.'],
];
