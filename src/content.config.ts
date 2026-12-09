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

const dateSchema = z.preprocess((value) => {
	if (typeof value === 'string') {
		const european = value.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
		if (european) {
			const [, day, month, year] = european;
			return `${year}-${month}-${day}`;
		}
	}
	return value;
}, z.coerce.date());

const events = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
	schema: z.object({
		date: dateSchema,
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
