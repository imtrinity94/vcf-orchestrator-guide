import { defineCollection, z } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        // Date the page was first published. Drives the "New" badge (src/lib/new-content.ts).
        added: z.coerce.date().optional(),
      }),
    }),
  }),
};
