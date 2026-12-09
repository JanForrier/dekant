import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const bands = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/bands' }),
	schema: z.object({
		name: z.string(),
		country: z.string(),
		image: z.string(),
		bandcamp_url: z.string().url().optional(),
		links: z
			.array(
				z.object({
					label: z.string(),
					url: z.string().url(),
				}),
			)
			.optional(),
	}),
});

const events = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
	schema: z.object({
		date: z.coerce.date(),
		doors: z.string(),
		image: z.string(),
		venue_name: z.string(),
		venue_city: z.string(),
		venue_address: z.string().optional(),
		admission_type: z.enum(['pwyc', 'fixed', 'free']),
		price: z.string().optional(),
		bands: z.array(z.string()).default([]),
	}),
});

const pages = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
	schema: z.object({
		title: z.string(),
	}),
});

export const collections = { bands, events, pages };
