import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { isUpcoming } from './dates';

export type EventEntry = CollectionEntry<'events'>;
export type BandEntry = CollectionEntry<'bands'>;

export async function getAllEvents(): Promise<EventEntry[]> {
	const events = await getCollection('events');
	return events.sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
}

export async function getUpcomingEvents(): Promise<EventEntry[]> {
	const events = await getAllEvents();
	return events.filter((event) => isUpcoming(event.data.date));
}

export async function getPastEvents(): Promise<EventEntry[]> {
	const events = await getAllEvents();
	return events
		.filter((event) => !isUpcoming(event.data.date))
		.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function resolveBands(slugs: string[]): Promise<BandEntry[]> {
	const bands: BandEntry[] = [];

	for (const slug of slugs) {
		const band = await getEntry('bands', slug);
		if (band) bands.push(band);
	}

	return bands;
}

export function withBase(path: string): string {
	const base = import.meta.env.BASE_URL;
	const normalized = path.startsWith('/') ? path.slice(1) : path;
	return `${base}${normalized}`;
}
