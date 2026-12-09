/** Astro `base: '/dekant'` yields BASE_URL without a trailing slash in v7. */
export function getBase(): string {
	const base = import.meta.env.BASE_URL || '/';
	return base.endsWith('/') ? base : `${base}/`;
}

export function withBase(path = ''): string {
	const base = getBase();
	const normalized = path.replace(/^\/+/, '');
	return normalized ? `${base}${normalized}` : base;
}
