import { DOMAINS } from '../../shared/framework.ts';

// Starter references. Only works whose bibliographic details are well established are listed;
// URLs are omitted rather than guessed.
export interface StarterSource {
  id: string;
  authors: string;
  year: number;
  title: string;
  publisher: string;
}

/** Domains come from the central framework; the description is the question each one answers. */
export const domains = DOMAINS.map((d) => ({ id: d.id, name: d.name, description: d.question }));

// PLACEHOLDER (Phase 0): not a real work. Phase 5 replaces it with the sources real entries cite.
export const sources: StarterSource[] = [
  { id: 'placeholder-source', authors: 'Placeholder Author', year: 2026, title: 'Placeholder source', publisher: 'Placeholder publisher' },
];
