import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

import { glob } from 'astro/loaders';

const editorialDate = z.iso.date().transform((value) => new Date(value + 'T00:00:00Z'));

const blog = defineCollection({
    loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/data/blog" }),
    schema: ({ image }) => z.object({
        title: z.string().trim().min(1),
        description: z.string().trim().min(1),
        publishedAt: editorialDate,
        updatedAt: editorialDate.optional(),
        readTimeMinutes: z.number().int().positive(),
        category: z.string().trim().min(1),
        tags: z.array(z.string().trim().min(1)).optional().default([]),
        image: image(),
        mobileImage: image().optional(),
        imageAlt: z.string().trim().min(1).optional(),
        thumbnail: image().optional(),
        obsolete: z.boolean().default(false),
        featured: z.boolean().optional().default(false),
        draft: z.boolean().optional().default(false),
    }),
});

export const collections = { blog };
