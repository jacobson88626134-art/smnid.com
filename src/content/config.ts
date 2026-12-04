import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string().default('마케팅 가이드'),
    keywords: z.string().optional(),
    image: z.string().default('/og-image.png'),
  }),
});

export const collections = { blog };