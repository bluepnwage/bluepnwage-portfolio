import type { SpotifyData } from "interfaces";

const spotifyPlaceholder = "https://open.spotify.com";

/** Shared demo track for the home player and local Spotify API mock. */
export const SPOTIFY_MOCK_NOW_PLAYING: SpotifyData = {
  isPlaying: true,
  title: "#BrooklynBloodPop! (feat. a featured artist with a long name)",
  artist: "Aqua, PinkPantheress, & Kenny Beats",
  album: "to hell with it (deluxe reissue)",
  albumImageUrl: "https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a",
  songUrl: spotifyPlaceholder,
  albumUrl: spotifyPlaceholder,
  artistUrl: spotifyPlaceholder,
  progressMs: 73_400,
  durationMs: 187_000,
  explicit: true
};

export function isSpotifyMockEnabled(): boolean {
  const value = process.env.SPOTIFY_MOCK;
  if (value === "0" || value === "false") return false;
  if (value === "1" || value === "true") return true;
  return process.env.NODE_ENV === "development";
}

export function getMockNowPlaying(): SpotifyData {
  const durationMs = Number(process.env.SPOTIFY_MOCK_DURATION_MS) || SPOTIFY_MOCK_NOW_PLAYING.durationMs;
  const progressMs = Number(process.env.SPOTIFY_MOCK_PROGRESS_MS) || SPOTIFY_MOCK_NOW_PLAYING.progressMs;

  return {
    ...SPOTIFY_MOCK_NOW_PLAYING,
    isPlaying: true,
    title: process.env.SPOTIFY_MOCK_TITLE ?? SPOTIFY_MOCK_NOW_PLAYING.title,
    artist: process.env.SPOTIFY_MOCK_ARTIST ?? SPOTIFY_MOCK_NOW_PLAYING.artist,
    album: process.env.SPOTIFY_MOCK_ALBUM ?? SPOTIFY_MOCK_NOW_PLAYING.album,
    albumImageUrl: process.env.SPOTIFY_MOCK_ALBUM_IMAGE_URL ?? SPOTIFY_MOCK_NOW_PLAYING.albumImageUrl,
    progressMs,
    durationMs,
    explicit: process.env.SPOTIFY_MOCK_EXPLICIT === "1" || SPOTIFY_MOCK_NOW_PLAYING.explicit
  };
}