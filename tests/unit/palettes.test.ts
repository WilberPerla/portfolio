import { describe, it, expect } from 'vitest';
import { palettes } from '@lib/palettes';

describe('palettes', () => {
  it('defines all seven palette names', () => {
    const names = Object.keys(palettes).sort();
    expect(names).toEqual(['amber', 'indigo', 'rose', 'sage', 'slate', 'stone', 'teal']);
  });

  it('every palette has from/via/to/ink as 7-char hex', () => {
    for (const p of Object.values(palettes)) {
      for (const color of [p.from, p.via, p.to, p.ink]) {
        expect(color).toMatch(/^#[0-9a-f]{6}$/i);
      }
    }
  });
});
