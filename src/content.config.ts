import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.string(),
    year: z.number(),
    order: z.number().default(99),
  }),
});

const method = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/method' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    chapter: z.number(),
    part: z.string(),
    status: z.enum(['outline', 'draft']).default('draft'),
  }),
});

export const collections = { work, method };
