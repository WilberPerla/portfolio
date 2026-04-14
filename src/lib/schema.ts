import { z } from 'astro:content';

export const Palette = z.enum([
  'amber',
  'slate',
  'teal',
  'sage',
  'rose',
  'indigo',
  'stone',
]);
export type PaletteName = z.infer<typeof Palette>;

export const Tag = z.enum([
  'Python',
  'SQL',
  'Tableau',
  'ML',
  'EDA',
  'Visualization',
  'Statistics',
]);
export type TagName = z.infer<typeof Tag>;

export const ALL_TAGS: TagName[] = [
  'Python',
  'SQL',
  'Tableau',
  'ML',
  'EDA',
  'Visualization',
  'Statistics',
];
