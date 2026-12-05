import { getMockNowPlaying, isSpotifyMockEnabled } from "util/spotify-mock";
import { getNowPlaying } from "util/spotify";
export const runtime = "edge";
export const dynamic = "force-dynamic";

const jsonHeaders = {
  "content-type": "application/json"
} as const;

export const GET = async () => {
  if (isSpotifyMockEnabled()) {
    return new Response(JSON.stringify(getMockNowPlaying()), {
      status: 200,
      headers: {
        ...jsonHeaders,
        "cache-control": "no-store"
      }
    });
  }

  const response = await getNowPlaying();
  if (response.status === 204 || response.status > 400) {
    return new Response(JSON.stringify({ isPlaying: false }), {
      status: 200,
      headers: jsonHeaders
    });
  }

  const song = await response.json();
  if (song.item === null) {
    return new Response(JSON.stringify({ isPlaying: false }), {
      status: 200,
      headers: jsonHeaders
    });
  }

  const isPlaying = song.is_playing;
  const title = song.item.name;
  const artist = song.item.artists[0].name;
  const artistUrl = song.item.artists[0].external_urls.spotify;
  const album = song.item.album.name;
  const albumImageUrl = song.item.album.images[0].url;
  const albumUrl = song.item.album.external_urls.spotify;
  const songUrl = song.item.external_urls.spotify;
  const progressMs = song.progress_ms;
  const durationMs = song.item.duration_ms;
  const explicit = song.item.explicit;

  const obj = {
    isPlaying,
    title,
    artist,
    artistUrl,
    albumImageUrl,
    album,
    albumUrl,
    songUrl,
    progressMs,
    durationMs,
    explicit
  };

  return new Response(JSON.stringify(obj), {
    status: 200,
    headers: {
      ...jsonHeaders,
      "cache-control": "public, s-maxage=45, stale-while-revalidate=30"
    }
  });
};
