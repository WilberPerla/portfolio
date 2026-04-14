import { defineCollection, z } from 'astro:content';
import { Palette, Tag } from '@/lib/schema';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    tagline: z.string().max(200),
    cover: z.object({
      palette: Palette,
      alt: z.string(),
      image: z.string().optional(),
    }),
    tags: z.array(Tag).min(1),
    tools: z.array(z.string()).default([]),
    role: z.string().default('Analyst'),
    timeline: z.string(),
    links: z.object({
      kaggle: z.string().url().optional(),
      github: z.string().url().optional(),
      tableau: z.string().url().optional(),
      external: z.string().url().optional(),
    }).default({}),
    featured: z.boolean().default(false),
    tableauEmbed: z.string().url().optional(),
  }),
});

export const collections = { projects };
