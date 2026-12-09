type BandcampOEmbed = {
	html?: string;
	thumbnail_url?: string;
	title?: string;
	author_name?: string;
};

export async function getBandcampEmbed(url: string): Promise<string | null> {
	try {
		const endpoint = `https://bandcamp.com/oembed?url=${encodeURIComponent(url)}&format=json`;
		const response = await fetch(endpoint);
		if (!response.ok) return null;

		const data = (await response.json()) as BandcampOEmbed;
		return data.html?.trim() || null;
	} catch {
		return null;
	}
}
