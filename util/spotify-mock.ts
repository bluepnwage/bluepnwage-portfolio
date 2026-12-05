import type { SpotifyData } from "interfaces";

export function isSpotifyMockEnabled(): boolean {
  const value = process.env.SPOTIFY_MOCK;
  return value === "1" || value === "true";
}

const spotifyPlaceholder = "https://open.spotify.com";

export function getMockNowPlaying(): SpotifyData {
  const durationMs = Number(process.env.SPOTIFY_MOCK_DURATION_MS) || 210_000;
  const progressMs = Number(process.env.SPOTIFY_MOCK_PROGRESS_MS) || 45_000;

  return {
    isPlaying: true,
    title: process.env.SPOTIFY_MOCK_TITLE ?? "Simulation (Mock Track)",
    artist: process.env.SPOTIFY_MOCK_ARTIST ?? "Spotify Widget Test",
    album: process.env.SPOTIFY_MOCK_ALBUM ?? "Local Dev",
    albumImageUrl:
      process.env.SPOTIFY_MOCK_ALBUM_IMAGE_URL ??
      "https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a",
    songUrl: spotifyPlaceholder,
    albumUrl: spotifyPlaceholder,
    artistUrl: spotifyPlaceholder,
    progressMs,
    durationMs,
    explicit: process.env.SPOTIFY_MOCK_EXPLICIT === "1"
  };
}