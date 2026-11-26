import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const entrySchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  image: z.object({
    url: z.string(),
    alt: z.string(),
  }),
  tags: z.array(z.string()),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/collections/posts' }),
  schema: entrySchema,
});

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/collections/projects' }),
  schema: entrySchema,
});

const challenges = defineCollection({
  loader: file('./src/collections/challenges/challenges.json'),
  schema: entrySchema,
});

export const collections = { posts, projects, challenges };
