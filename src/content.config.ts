import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const popular = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/popular' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    url: z.string().url(),
  }),
});

export const collections = { popular };
