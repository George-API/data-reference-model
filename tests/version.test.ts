// One version everywhere: the model version in code is the one MODEL.md declares and package.json publishes,
// so the header, citations, and docs never drift.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { MODEL_VERSION } from '../shared/framework.ts';

const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

describe('the model version', () => {
  it('matches the version MODEL.md declares', () => {
    expect(read('docs/MODEL.md').match(/\*\*Version (\d+\.\d+)\*\*/)?.[1]).toBe(MODEL_VERSION);
  });

  it('is the version the package publishes, major and minor', () => {
    const pkg = JSON.parse(read('package.json')) as { version: string };
    expect(pkg.version.split('.').slice(0, 2).join('.')).toBe(MODEL_VERSION);
  });
});
