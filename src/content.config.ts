import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

// Blog and changelog entries live in src/content/<collection>/<lang>/<slug>.md (lang: en | vi).
export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	blog: defineCollection({
		loader: glob({ pattern: '{en,vi}/*.md', base: './src/content/blog' }),
		schema: z.object({
			title: z.string(),
			description: z.string(),
			date: z.coerce.date(),
			author: z.string().default('Manta maintainers'),
		}),
	}),
	changelog: defineCollection({
		loader: glob({ pattern: '{en,vi}/*.md', base: './src/content/changelog' }),
		schema: z.object({
			title: z.string(),
			date: z.coerce.date(),
			version: z.string(),
		}),
	}),
};
