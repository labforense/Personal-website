import { defineCollection, z } from 'astro:content';

const regional = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    category: z.string(),
  }),
});

export const collections = {
  'regional': regional,
};
