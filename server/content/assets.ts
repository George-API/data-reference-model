import type { StarterAsset } from './types.ts';

// PLACEHOLDER content. These two entries exist only so the engine, its tests, and its journeys run
// before Phase 5 writes real entries; nothing here is a model decision.
// Search tests rely on: the titles, the aliases, and the content words "lantern" and "scaffold".
export const assets: StarterAsset[] = [
  {
    id: 'placeholder-concept',
    title: 'Placeholder Concept',
    type: 'concept',
    aliases: [{ term: 'stand-in idea', type: 'synonym' }],
    definition: 'Stand-in entry that occupies the place of a real concept until entries are written.',
    explanation: 'Placeholder text. A real entry explains how its idea works and why it matters here. The word lantern appears only in this field, so search can be tested on content matches. It is a scaffold, not an idea.',
    use: 'Placeholder text: when a practitioner reaches for the idea, and how.',
    example: 'Placeholder text: one concrete, vendor-neutral case.',
    watchOut: 'Placeholder text: when the idea fails or misleads.',
    authority: 'established',
    roles: [{ role: 'data-governance-lead', level: 'core' }],
    lifecycle: ['cross-cutting'],
    reviewed: '2026-11-25',
    sources: [['placeholder-source', 'Placeholder citation', 'ch. 1']],
  },
  {
    id: 'placeholder-technique',
    title: 'Placeholder Technique',
    type: 'technique',
    aliases: [{ term: 'dummy procedure', type: 'synonym' }],
    definition: 'Stand-in procedure that occupies the place of a real technique until entries are written.',
    explanation: 'Placeholder text. A real entry explains how the technique works here.',
    use: 'Placeholder text: the steps a practitioner follows.',
    example: 'Placeholder text: one concrete, vendor-neutral case.',
    watchOut: 'Placeholder text: when the technique fails or misleads.',
    authority: 'emerging',
    roles: [{ role: 'data-governance-lead', level: 'core' }, { role: 'data-steward', level: 'adjacent' }],
    lifecycle: ['plan'],
    reviewed: '2026-11-25',
    sources: [['placeholder-source', 'Placeholder citation', 'ch. 2']],
  },
];
