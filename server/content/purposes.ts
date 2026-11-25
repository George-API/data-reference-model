// Purposes: the job an entry helps with, independent of its domain. Every starter entry has one.
// Curated content: existing libraries follow this classification through the starter sync.
export interface StarterPurpose {
  id: string;
  name: string;
  question: string;
  entries: string[];
}

// PLACEHOLDER (Phase 0): one job, so the function facet has a value. The real facets are decided in Phase 2.
export const purposes: StarterPurpose[] = [
  {
    id: 'placeholder-job',
    name: 'Placeholder job',
    question: 'Placeholder: which job does an entry help with?',
    entries: ['placeholder-concept', 'placeholder-technique'],
  },
];
