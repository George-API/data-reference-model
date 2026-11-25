// The real entries, one file per domain (server/content/entries/<domain-id>.ts), each exporting a DomainContent:
// the domain's entries and the relations stored on their side. List each file here, in framework domain order.
// Placement (sub-domain and why-line) stays in shared/framework.ts PLACEMENTS, the single source of the tree.
// tests/records.test.ts checks that every file holds only its own domain's entries and side-A relations.
import type { DomainContent } from '../types.ts';
import { content as dataQuality } from './data-quality.ts';
import { content as governance } from './governance.ts';
import { content as securityPrivacy } from './security-privacy.ts';
import { content as metadataSemantics } from './metadata-semantics.ts';
import { content as dataModelling } from './data-modelling.ts';
import { content as architectureSystems } from './architecture-systems.ts';
import { content as integrationProcessing } from './integration-processing.ts';
import { content as statistics } from './statistics.ts';
import { content as analyticsBi } from './analytics-bi.ts';
import { content as machineLearning } from './machine-learning.ts';

export const DOMAIN_CONTENT: DomainContent[] = [governance, securityPrivacy, metadataSemantics, dataQuality, dataModelling, architectureSystems, integrationProcessing, analyticsBi, statistics, machineLearning];
