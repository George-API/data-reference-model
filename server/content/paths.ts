// Learning paths: ordered routes through the library that build a mental model step by step.
// Each note says what the step adds to the picture, so the reader learns the structure, not just the parts.
export interface StarterPath {
  id: string;
  title: string;
  summary: string;
  steps: Array<[assetId: string, note: string]>;
}

// PLACEHOLDER (Phase 0). Phase 4 writes the real paths (one per role).
export const paths: StarterPath[] = [
  {
    id: 'placeholder-path',
    title: 'Placeholder path',
    summary: 'Placeholder: shows how an ordered route through entries appears.',
    steps: [
      ['placeholder-concept', 'Placeholder step: a path starts from its foundation.'],
      ['placeholder-technique', 'Placeholder step: each later step builds on the one before.'],
    ],
  },
];
