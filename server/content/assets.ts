import type { StarterAsset } from './types.ts';

// PLACEHOLDER content (Phase 0). These two entries exist only so the engine, its tests, and its journeys
// run before the information model is decided. Phase 5 replaces them; nothing here is a model decision.
// Search tests rely on: the titles, the aliases, and the content words "lantern" and "scaffold".
export const assets: StarterAsset[] = [
  {
    id: 'placeholder-concept',
    title: 'Placeholder Concept',
    type: 'concept',
    aliases: ['stand-in idea'],
    summary: 'Placeholder entry: a concept that stands in for real content until entries are written.',
    what: 'Placeholder text. A real entry explains its mechanism here. The word lantern appears only in this field, so search can be tested on content matches. It is a scaffold, not an idea.',
    spot: 'Placeholder text: the signals that show the idea matters in a situation.',
    use: 'Placeholder text: what a practitioner does with the idea.',
    transfer: 'Placeholder text: where else the same idea applies.',
    watchOut: 'Placeholder text: when the idea fails or misleads.',
    card: ['Placeholder text for the When line of a card, kept one sentence long.', 'Placeholder text for the How line of a card, also kept one sentence long.'],
    evidence: 'established',
    sources: [['placeholder-source', 'Placeholder citation']],
  },
  {
    id: 'placeholder-technique',
    title: 'Placeholder Technique',
    type: 'technique',
    aliases: ['dummy procedure'],
    summary: 'Placeholder entry: a technique that stands in for real content until entries are written.',
    what: 'Placeholder text. A real entry explains how the technique works here.',
    spot: 'Placeholder text: the signals that show the technique applies.',
    use: 'Placeholder text: the steps a practitioner follows.',
    transfer: 'Placeholder text: where else the same technique applies.',
    watchOut: 'Placeholder text: when the technique fails or misleads.',
    card: ['Placeholder text for the When line of a second card, one sentence long.', 'Placeholder text for the How line of a second card, one sentence long.'],
    evidence: 'practice',
    sources: [['placeholder-source', 'Placeholder citation']],
  },
];
