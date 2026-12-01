import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().optional().default(''),
			categories: z.array(z.string()).optional().default([]),
			// Image à la une de l'ancien blog WordPress (nom de fichier dans public/images)
			coverImage: z.string().optional(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// « format » : vignettes des galeries au format d'origine (verticales et horizontales), sans recadrage
			vignettes: z.enum(['format']).optional(),
		}),
});

export const collections = { blog };
