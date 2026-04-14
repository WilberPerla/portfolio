import { describe, it, expect } from 'vitest';
import { buildCoverSvg } from '@lib/palettes';

describe('buildCoverSvg', () => {
  it('returns valid svg with gradient stops from the named palette', () => {
    const svg = buildCoverSvg({ palette: 'sage', title: 'Olympic History' });
    expect(svg).toMatch(/<svg/);
    expect(svg).toContain('#d7e4d0');
    expect(svg).toContain('#6b8566');
    expect(svg).toContain('Olympic History');
  });

  it('escapes xml-dangerous characters in the title', () => {
    const svg = buildCoverSvg({ palette: 'slate', title: 'A & B <test>' });
    expect(svg).toContain('A &amp; B &lt;test&gt;');
  });

  it('omits tag line element when tagLine is not provided', () => {
    const svg = buildCoverSvg({ palette: 'rose', title: 'NYC Airbnb' });
    const tagTextCount = (svg.match(/<text /g) ?? []).length;
    expect(tagTextCount).toBe(1);
  });

  it('includes tag line when provided', () => {
    const svg = buildCoverSvg({ palette: 'amber', title: 'X', tagLine: '2023' });
    expect(svg).toContain('>2023<');
  });
});
