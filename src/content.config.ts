import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishedAt: z.coerce.date(),
  updatedAt: z.coerce.date().optional(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().default('/images/articles/glacier-cover-1200.webp'),
  coverAlt: z.string().default('雪山冰川与高海拔云海自然摄影'),
  author: z.string().default('云巅加速编辑部'),
  schemaType: z.enum(['Article', 'BlogPosting', 'HowTo']).default('Article'),
  sourceAttribution: z
    .enum(['官方资料', '公开资料', '独立测试', '编辑分析', '商业推广'])
    .default('编辑分析'),
  readingTime: z.string().default('6 分钟'),
  platform: z.enum(['Windows', 'macOS', 'Android', 'iOS', '通用']).optional(),
  howToSteps: z
    .array(
      z.object({
        name: z.string(),
        text: z.string(),
      })
    )
    .optional(),
});

export const collections = {
  reviews: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/reviews' }),
    schema: articleSchema,
  }),
  knowledge: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/knowledge' }),
    schema: articleSchema,
  }),
  clients: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/clients' }),
    schema: articleSchema,
  }),
  guides: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
    schema: articleSchema,
  }),
};
