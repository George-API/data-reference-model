// Runtime validation (server-side). Shared vocabulary and types live in vocab.ts.
import { z } from 'zod';
import {
  ALIAS_TYPES,
  ASSET_STATUSES,
  ASSET_TYPES,
  AUTHORITY_LEVELS,
  LIFECYCLE_STAGES,
  MAX_ADJACENT_ROLES,
  MAX_CORE_ROLES,
  ROLES,
  ROLE_LEVELS,
  SOURCE_KINDS,
  type AssetData,
  type AssetInput,
} from './vocab.ts';

export * from './vocab.ts';

export const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const id = z.string().regex(ID_PATTERN, 'Use lowercase letters, numbers, and hyphens').max(64);
const text = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} must be ${max} characters or fewer`);
const optionalText = (max: number) => z.string().trim().max(max).optional().transform((v) => (v ? v : undefined));
const key = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

export const assetInputSchema = z
  .object({
    title: text('Preferred term', 80),
    type: z.enum(ASSET_TYPES),
    domainId: id,
    definition: text('Definition', 300),
    explanation: text('Explanation', 1500),
    use: text('Use', 1500),
    example: text('Example', 1000),
    scopeNote: optionalText(600),
    watchOut: text('Watch out', 1500),
    aliases: z
      .array(z.object({ term: z.string().trim().min(1).max(60), type: z.enum(ALIAS_TYPES) }))
      .max(16)
      .default([]),
    authority: z.enum(AUTHORITY_LEVELS),
    roles: z.array(z.object({ role: z.enum(ROLES), level: z.enum(ROLE_LEVELS) })).max(MAX_CORE_ROLES + MAX_ADJACENT_ROLES).default([]),
    foundation: z.boolean().default(false),
    lifecycle: z.array(z.enum(LIFECYCLE_STAGES)).min(1, 'Give the one or two stages where the idea primarily acts').max(2, 'At most two stages: choose where it primarily acts'),
    reviewed: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use an ISO date (YYYY-MM-DD)').optional(),
    history: optionalText(600),
    status: z.enum(ASSET_STATUSES).default('published'),
    sources: z
      .array(z.object({ sourceId: id, note: optionalText(300), section: optionalText(120), defines: z.boolean().optional(), after: id.optional() }))
      .max(12)
      .default([]),
  })
  .superRefine((a, ctx) => {
    const issue = (path: string, message: string) => ctx.addIssue({ code: 'custom', path: [path], message });
    // E8: aliases are distinct from each other and from the preferred term.
    const labels = a.aliases.map((x) => key(x.term));
    if (new Set(labels).size !== labels.length) issue('aliases', 'Duplicate alias');
    if (labels.includes(key(a.title))) issue('aliases', 'An alias repeats the preferred term');
    // E7: the definition never uses the whole term or an alias (MODEL.md §4).
    const def = ` ${key(a.definition)} `;
    for (const t of [a.title, ...a.aliases.filter((x) => x.type !== 'variant' && x.type !== 'abbreviation').map((x) => x.term)]) {
      if (def.includes(` ${key(t)} `)) issue('definition', `The definition uses the term “${t}”`);
    }
    // E14: role limits. Foundation replaces the core list; each role appears once.
    const core = a.roles.filter((r) => r.level === 'core');
    const adjacent = a.roles.filter((r) => r.level === 'adjacent');
    if (new Set(a.roles.map((r) => r.role)).size !== a.roles.length) issue('roles', 'A role is listed twice');
    if (a.foundation && core.length) issue('roles', 'A foundation entry lists no core roles');
    if (!a.foundation && (core.length < 1 || core.length > MAX_CORE_ROLES)) issue('roles', `Give 1 to ${MAX_CORE_ROLES} core roles, or mark the entry foundation`);
    if (adjacent.length > MAX_ADJACENT_ROLES) issue('roles', `At most ${MAX_ADJACENT_ROLES} adjacent roles`);
    // E14: lifecycle is the one or two stages where the idea primarily acts.
    if (new Set(a.lifecycle).size !== a.lifecycle.length) issue('lifecycle', 'A stage is listed twice');
    if (new Set(a.sources.map((s) => s.sourceId)).size !== a.sources.length) issue('sources', 'A source is listed twice');
  });
// Compile-time proof that validators and shared types agree: validated output fits the
// stored shape, and anything a client may send is accepted input.
type Assignable<From, To> = [From] extends [To] ? true : never;
const _assetData: Assignable<z.output<typeof assetInputSchema>, AssetData> = true;
const _assetInput: Assignable<AssetInput, z.input<typeof assetInputSchema>> = true;
void _assetData;
void _assetInput;

export const sourceInputSchema = z.object({
  title: text('Title', 200),
  authors: text('Authors', 200),
  year: z.number().int().min(1500).max(2100).optional(),
  edition: optionalText(160),
  kind: z.enum(SOURCE_KINDS).optional(),
  publisher: optionalText(160),
  url: z
    .string()
    .trim()
    .max(500)
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine((v) => v === undefined || /^https?:\/\//.test(v), 'Links must start with http:// or https://'),
});

export const pathSchema = z.object({
  id,
  title: text('Title', 80),
  summary: text('Summary', 240),
  steps: z.array(z.object({ assetId: id, note: text('Step note', 300) })).min(2).max(12),
});
