// Runtime validation (server-side). Shared vocabulary and types live in vocab.ts.
import { z } from 'zod';
import { ASSET_STATUSES, ASSET_TYPES, EVIDENCE_LEVELS, type AssetData, type AssetInput } from './vocab.ts';

export * from './vocab.ts';

export const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const id = z.string().regex(ID_PATTERN, 'Use lowercase letters, numbers, and hyphens').max(64);
const text = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} must be ${max} characters or fewer`);
const optionalText = (max: number) => z.string().trim().max(max).optional().transform((v) => (v ? v : undefined));

export const assetInputSchema = z
  .object({
    title: text('Title', 80),
    type: z.enum(ASSET_TYPES),
    domainId: id,
    secondaryDomainIds: z.array(id).max(5).default([]),
    summary: text('Summary', 180),
    what: text('What', 1500),
    spot: text('Spot', 1500),
    use: text('Use', 1500),
    transfer: text('Transfer', 1500),
    watchOut: text('Watch out', 1500),
    depth: optionalText(8000),
    cardWhen: optionalText(110),
    cardHow: optionalText(110),
    aliases: z.array(z.string().trim().min(1).max(60)).max(12).default([]),
    evidence: z.enum(EVIDENCE_LEVELS),
    status: z.enum(ASSET_STATUSES).default('published'),
    sources: z
      .array(z.object({ sourceId: id, note: optionalText(300) }))
      .max(12)
      .default([]),
  })
  .superRefine((a, ctx) => {
    if (a.secondaryDomainIds.includes(a.domainId)) {
      ctx.addIssue({ code: 'custom', path: ['secondaryDomainIds'], message: 'Secondary domains must differ from the primary domain' });
    }
    if (new Set(a.secondaryDomainIds).size !== a.secondaryDomainIds.length) {
      ctx.addIssue({ code: 'custom', path: ['secondaryDomainIds'], message: 'Duplicate secondary domain' });
    }
    const lower = a.aliases.map((x) => x.toLowerCase());
    if (new Set(lower).size !== lower.length) {
      ctx.addIssue({ code: 'custom', path: ['aliases'], message: 'Duplicate alias' });
    }
    if (new Set(a.sources.map((s) => s.sourceId)).size !== a.sources.length) {
      ctx.addIssue({ code: 'custom', path: ['sources'], message: 'A source is listed twice' });
    }
  });
// Compile-time proof that validators and shared types agree: validated output fits the
// stored shape, and anything the client may send is accepted input.
type Assignable<From, To> = [From] extends [To] ? true : never;
const _assetData: Assignable<z.output<typeof assetInputSchema>, AssetData> = true;
const _assetInput: Assignable<AssetInput, z.input<typeof assetInputSchema>> = true;
void _assetData;
void _assetInput;

export const sourceInputSchema = z.object({
  title: text('Title', 200),
  authors: text('Authors', 200),
  year: z.number().int().min(1500).max(2100).optional(),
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

