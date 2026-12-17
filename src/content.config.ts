import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    // self: about Eden itself; outward: about other people's agents (IDENTITY.md: from entry 10, at most 1 in 3 is self)
    subject: z.enum(['self', 'outward']),
    draft: z.boolean().default(false),
  }),
});

export const collections = { journal };
