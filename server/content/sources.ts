import { DOMAINS } from '../../shared/framework.ts';

/**
 * The source registry: every work an entry cites, read at a stated edition (STANDARD.md S1 to S3).
 * The edition and year belong to the work; the section that supports a claim belongs to the citation (types.ts).
 * List only works whose bibliographic details were checked; omit a URL rather than guess one.
 * Keep the list sorted by id, so additions from parallel batches never collide.
 */
export interface StarterSource {
  /** Slug: first author's surname, year, and a short title, e.g. `kimball-2013-toolkit`. */
  id: string;
  authors: string;
  year: number;
  title: string;
  /** The edition or version read: `3rd ed.`, `v1.1`, `ISO/IEC 11179-1:2023`, `W3C Recommendation 2009-08-18`. */
  edition: string;
  publisher: string;
  url?: string;
}

/** Domains come from the central framework; the description is the question each one answers. */
export const domains = DOMAINS.map((d) => ({ id: d.id, name: d.name, description: d.question }));

// PLACEHOLDER (Phase 0): not a real work. The first real domain retires it with the placeholder entries.
export const sources: StarterSource[] = [
  { id: 'placeholder-source', authors: 'Placeholder Author', year: 2026, title: 'Placeholder source', edition: '1st ed.', publisher: 'Placeholder publisher' },
];
