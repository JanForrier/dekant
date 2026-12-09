const dateFormatter = new Intl.DateTimeFormat('nl-BE', {
	weekday: 'long',
	day: 'numeric',
	month: 'long',
	year: 'numeric',
});

const shortDateFormatter = new Intl.DateTimeFormat('nl-BE', {
	day: 'numeric',
	month: 'short',
	year: 'numeric',
});

export function formatEventDate(date: Date): string {
	return dateFormatter.format(date);
}

export function formatShortDate(date: Date): string {
	return shortDateFormatter.format(date);
}

export function startOfToday(): Date {
	const now = new Date();
	return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function isUpcoming(date: Date, today = startOfToday()): boolean {
	const eventDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
	return eventDay.getTime() >= today.getTime();
}
