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
