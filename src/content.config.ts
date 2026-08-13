import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    topic: z.enum(['deep-learning', 'thoughts']),
    tags: z.array(z.string()).default([]),
    locale: z.enum(['fr', 'en']),
    translationKey: z.string(),
    slug: z.string(),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    imageSmall: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

export const collections = { posts };
