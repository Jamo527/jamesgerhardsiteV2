import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({
    index: z.number().int().positive(),
    title: z.string(),
    description: z.string(),
    role: z.string(),
    location: z.string().optional(),
    dates: z.string(),
    cover: z.string(),
    coverAlt: z.string(),
    socialImage: z.string().optional(),
    links: z.array(z.object({ label: z.string(), href: z.url({ protocol: /^https?$/ }) })).default([]),
  }),
});

export const collections = { projects };
