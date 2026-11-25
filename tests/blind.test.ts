// The blind inputs must not leak the structure they are used to test.
import { describe, expect, it } from 'vitest';
import { entriesText } from '../scripts/blind.ts';
import { DOMAINS } from '../shared/framework.ts';

describe('blind structure-review inputs', () => {
  it('lists every entry with no reference, code, or framework order', () => {
    const lines = entriesText().split('\n');
    expect(lines).toHaveLength(DOMAINS.flatMap((d) => d.subdomains.flatMap((s) => s.entries)).length);
    expect(entriesText()).not.toMatch(/\b[A-Z]{2}\.[A-Z]{2}(-\d{2})?\b/);
    const titles = lines.map((l) => l.replace(/^E\d+ /, '').split(':')[0]!);
    expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)));
  });
});
