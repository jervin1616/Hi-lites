import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Image "slot" names resolve to files in src/assets/placeholders (see src/lib/images.ts). */
const slot = z.string().min(1);

/** One Markdown file per stylist. Add a 5th/6th by adding one file. Body = bio. */
const stylists = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/stylists' }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    order: z.number().default(100),
    photo: slot,
    photoAlt: z.string().optional(),
    specialties: z.array(z.string()).min(1),
    specialty: z.string(),
    philosophy: z.string(),
    experience: z.string(),
    askMeAbout: z.array(z.string()).min(1),
    placeholder: z.boolean().default(false),
  }),
});

/** One JSON file per service category. Prices show only if `price` is set. */
const services = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(100),
    blurb: z.string(),
    image: slot,
    imageAlt: z.string(),
    items: z.array(
      z.object({
        name: z.string(),
        description: z.string(),
        price: z.string().optional(), // e.g. "$65" or "from $120". Omit => "Call for pricing"
      }),
    ),
  }),
});

/** Reviews: src/content/reviews/reviews.json. `id` is auto-assigned from array position. */
const reviews = defineCollection({
  loader: file('src/content/reviews/reviews.json', {
    parser: (text) =>
      (JSON.parse(text) as Record<string, unknown>[]).map((r, i) => ({ id: String(i + 1), ...r })),
  }),
  schema: z.object({
    author: z.string(), // first name + last initial, e.g. "Jane D."
    // Google reviews have stars. Facebook uses "recommends" (yes/no), so rating is optional there.
    rating: z.number().min(1).max(5).optional(),
    recommends: z.boolean().default(false),
    text: z.string(),
    source: z.enum(['Google', 'Facebook']),
    date: z.string().optional(),
    placeholder: z.boolean().default(false),
  }),
});

const faqs = defineCollection({
  loader: file('src/content/faqs/faqs.json', {
    parser: (text) =>
      (JSON.parse(text) as Record<string, unknown>[]).map((r, i) => ({ id: String(i + 1), ...r })),
  }),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    page: z.enum(['services', 'bridal', 'contact', 'join']).default('services'),
  }),
});

const gallery = defineCollection({
  loader: file('src/content/gallery/gallery.json', {
    parser: (text) =>
      (JSON.parse(text) as Record<string, unknown>[]).map((r, i) => ({ id: String(i + 1), ...r })),
  }),
  schema: z.object({
    image: slot,
    alt: z.string(),
    category: z.enum(['Cut', 'Color', 'Bridal', 'Nails']),
    placeholder: z.boolean().default(true),
  }),
});

export const collections = { stylists, services, reviews, faqs, gallery };
