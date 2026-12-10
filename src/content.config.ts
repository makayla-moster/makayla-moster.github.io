import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    authors: z.string(),
    venue: z.string(),
    // Optional fields: leave blank until you have verified the information.
    type: z.enum(['conference', 'journal', 'workshop', 'dissertation', 'other', 'doctoral']).default('other'),
    abstract: z.string().optional(),
    slides: z.string().optional(), // Local PDF or image URL for inline slides
    poster: z.string().optional(), // Local PDF or image URL for inline poster
    pdf: z.string().optional(), // e.g. /papers/my-paper.pdf (place file in public/papers/)
    doi: z.string().optional(),
    links: z.record(z.string()).default({}),
  }),
});
export const collections = { publications };
