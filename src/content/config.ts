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
    // Case-study template opt-in (v2). Default keeps the existing layout.
    // Note: NOT named "layout" because Astro reserves that key in MD frontmatter.
    template: z.enum(['default', 'case-study']).default('default'),
    impact: z.array(z.string()).optional(),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
    insights: z.array(z.object({ title: z.string(), body: z.string() })).optional(),
    businessImpact: z.object({
      audiences: z.array(z.string()).optional(),
      decisions: z.array(z.string()).optional(),
    }).optional(),
    skills: z.array(z.string()).optional(),
    closing: z.string().optional(),
  }),
});

export const collections = { projects };
