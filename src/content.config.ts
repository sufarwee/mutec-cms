import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// ข่าว/ประกาศ — ครูเพิ่มผ่าน Pages CMS (/.pages.yml) ได้
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      category: z.enum(['ประกาศ', 'กิจกรรม', 'รับสมัคร', 'บริการ', 'ร่วมงานกับเรา', 'บทความ']),
      summary: z.string(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      gallery: z.array(image()).optional(),
      embed: z.string().url().optional(),
      legacyUrl: z.string().url().optional(),
      draft: z.boolean().default(false),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string(), description: z.string(), author: z.string().optional() }),
});

const faq = defineCollection({
  loader: file('src/data/faq.json'),
  schema: z.object({ group: z.string(), q: z.string(), a: z.string(), links: z.array(z.object({ label: z.string(), href: z.string() })).optional() }),
});

export const collections = { news, pages, faq };
