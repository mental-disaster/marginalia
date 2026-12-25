import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  posts: defineCollection({
    loader: glob({ pattern: '*/index.md', base: './src/content/posts' }),
    schema: z.object({
      title: z.string(),
      date: z.coerce.date(),
      category: z.enum(['dev', 'thoughts', 'hobby', 'ai']),
      description: z.string().optional(),
      series: z.string().optional(),
      draft: z.boolean().optional(),
    }),
  }),
  notes: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/notes' }),
    schema: z.object({ date: z.coerce.date() }),
  }),
};
