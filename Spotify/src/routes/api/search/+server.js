import { SPOTIFY_TOKEN } from '$env/static/private';

export async function GET({ url }) {
	const artist = url.searchParams.get("artist");

	// 1. Artist suchen → ID holen
	const search = await fetch(
		`https://api.spotify.com/v1/search?q=${artist}&type=artist&limit=1`,
		{
			headers: {
				Authorization: `Bearer ${SPOTIFY_TOKEN}`
			}
		}
	);

	const searchData = await search.json();

	if (!searchData.artists.items.length) {
		return new Response(JSON.stringify({ error: 'Artist not found' }), { status: 404 });
	}

	const artistId = searchData.artists.items[0].id;

	// 2. Top songs holen
	const topTracks = await fetch(
		`https://api.spotify.com/v1/artists/${artistId}/top-tracks?market=US`,
		{
			headers: {
				Authorization: `Bearer ${SPOTIFY_TOKEN}`
			}
		}
	);

	const trackData = await topTracks.json();

	const result = trackData.tracks.map(t => ({
		name: t.name,
		preview: t.preview_url,
		albumCover: t.album.images?.[0]?.url
	}));

	return new Response(JSON.stringify(result));
}
