// Enforces docs/product/DESIGN.md §2: greyscale everywhere, hue only in tokens and the domain palette (Explorer and Index).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');

/** Chroma of a hex colour (max channel minus min, 0 to 1). */
const chroma = (hex: string) => {
  const h = hex.length === 4 ? [...hex.slice(1)].map((c) => c + c).join('') : hex.slice(1);
  const rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return Math.max(...rgb) - Math.min(...rgb);
};

describe('the design rules', () => {
  it('uses colour only in token declarations and the Explorer palette', () => {
    const offenders = css.split('\n').flatMap((line, i) => {
      const text = line.trim();
      if (text.startsWith('--') || /^\.explorer(, \.index)? \{/.test(text)) return [];
      const hexes = text.match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g) ?? [];
      const hsl = [...text.matchAll(/hsl\(\s*\d+[ ,]+(\d+)%/g)].map((m) => Number(m[1]));
      const coloured = hexes.some((h) => chroma(h) > 0.08) || hsl.some((sat) => sat > 8);
      return coloured ? [`${i + 1}: ${text.slice(0, 90)}`] : [];
    });
    expect(offenders).toEqual([]);
  });
});
