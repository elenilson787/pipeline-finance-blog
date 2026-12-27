import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    updatedDate: z.string().optional(),
    readTime: z.string().optional(),
    category: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ).optional(),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(), // data da notícia, ex.: "December 7, 2026"
    category: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    sourceName: z.string().optional(), // ex.: "Investopedia"
    sourceUrl: z.string().optional(),
    noindex: z.boolean().optional(), // poda AdSense 27/12/2026: fora do índice, no ar
  }),
});

export const collections = { guides, news };
