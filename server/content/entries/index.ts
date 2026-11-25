// The real entries, one file per domain (server/content/entries/<domain-id>.ts), each exporting a DomainContent:
// the domain's entries and the relations stored on their side. List each file here, in framework domain order.
// Placement (sub-domain and why-line) stays in shared/framework.ts PLACEMENTS, the single source of the tree.
// tests/records.test.ts checks that every file holds only its own domain's entries and side-A relations.
import type { DomainContent } from '../types.ts';
import { content as dataQuality } from './data-quality.ts';

export const DOMAIN_CONTENT: DomainContent[] = [dataQuality];
