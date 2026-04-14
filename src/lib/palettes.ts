import type { PaletteName } from './schema';

export interface PaletteColors {
  from: string;
  via: string;
  to: string;
  ink: string;
}

export const palettes: Record<PaletteName, PaletteColors> = {
  sage:   { from: '#d7e4d0', via: '#a8bfa0', to: '#6b8566', ink: '#1a2a18' },
  rose:   { from: '#f3d7d0', via: '#c79287', to: '#8e524b', ink: '#3a1512' },
  slate:  { from: '#d4dae0', via: '#8a96a4', to: '#4a5668', ink: '#0f1825' },
  amber:  { from: '#f3e0c0', via: '#d4a469', to: '#8b5a1e', ink: '#3a220a' },
  indigo: { from: '#d5d3e8', via: '#8a87b8', to: '#463d75', ink: '#141029' },
  teal:   { from: '#cde0dc', via: '#7aa8a0', to: '#376a62', ink: '#0a2420' },
  stone:  { from: '#e5e0d8', via: '#a89c88', to: '#5a4e38', ink: '#221a0a' },
};

export interface CoverSvgOptions {
  palette: PaletteName;
  title: string;
  tagLine?: string;
  width?: number;
  height?: number;
}

export function buildCoverSvg(opts: CoverSvgOptions): string {
  const { from, via, to, ink } = palettes[opts.palette];
  const width = opts.width ?? 1200;
  const height = opts.height ?? 900;
  const tag = opts.tagLine ?? '';
  const title = escapeXml(opts.title);
  const tagEsc = escapeXml(tag);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${from}"/>
      <stop offset="55%" stop-color="${via}"/>
      <stop offset="100%" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="h" cx="28%" cy="22%" r="60%">
      <stop offset="0%" stop-color="rgba(255,255,255,0.22)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#h)"/>
  <text x="72" y="${height - 120}" fill="${ink}" font-family="Fraunces, Georgia, serif" font-size="76" font-weight="500" letter-spacing="-1.5">${title}</text>
  ${tag ? `<text x="72" y="${height - 64}" fill="${ink}" font-family="ui-monospace, Menlo, monospace" font-size="22" opacity="0.7" letter-spacing="2">${tagEsc}</text>` : ''}
</svg>`;
}

function escapeXml(s: string): string {
  return s.replace(/[<>&"']/g, (c) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    '"': '&quot;',
    "'": '&apos;',
  }[c] as string));
}
