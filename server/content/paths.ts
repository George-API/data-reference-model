// Learning paths: ordered routes through the library that build a mental model step by step.
// Each note says what the step adds to the picture, so the reader learns the structure, not just the parts.
export interface StarterPath {
  id: string;
  title: string;
  summary: string;
  steps: Array<[assetId: string, note: string]>;
}

// SEED PATH: one real route, so the engine's tests and journeys have a path to run on. Phase 4 writes one path per
// role through its core entries (STANDARD.md M8) and replaces or keeps this one on its merits.
export const paths: StarterPath[] = [
  {
    id: 'judging-data-quality',
    title: 'Judging data quality',
    summary: 'From what quality means to how it is measured, assessed, checked, and watched over time.',
    steps: [
      ['data-quality', 'Start here: quality is not a property of data alone but how well they meet the needs of one use.'],
      ['data-quality-dimension', 'Because needs differ, quality is judged one aspect at a time. Dimensions are those aspects.'],
      ['completeness', 'One dimension in detail: are the records and values a use expects present? Complete data can still be wrong.'],
      ['data-quality-measure', 'A dimension becomes checkable once it has a measure: a formula, a scale, and a threshold set for the use.'],
      ['data-profiling', 'Before judging data, look at what they contain: types, ranges, nulls, and dependencies. Profiling describes; it does not judge.'],
      ['data-quality-assessment', 'Assessment brings the pieces together: measure the chosen dimensions, compare with the thresholds, and conclude how fit the data are.'],
      ['data-validation', 'Validation turns agreed rules into tests at the point data enter or leave, so failing data are stopped before use.'],
      ['data-quality-monitoring', 'Data that were fit last month may not be today. Monitoring repeats the measures over time and raises an alert when quality falls.'],
    ],
  },
];
