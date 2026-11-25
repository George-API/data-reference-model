// Sub-domains and every starter entry's placement come from the central framework (shared/framework.ts).
import { DOMAINS } from '../../shared/framework.ts';

export interface StarterSubdomain {
  id: string;
  domainId: string;
  name: string;
  entries: string[];
}

export const subdomains: StarterSubdomain[] = DOMAINS.flatMap((d) => d.subdomains.map((s) => ({ id: s.id, domainId: d.id, name: s.name, entries: s.entries.map(([id]) => id) })));
