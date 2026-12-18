import type { SpotifyData } from "interfaces";
import { SPOTIFY_MOCK_NOW_PLAYING } from "util/spotify-mock";

export type CrateTrack = Omit<SpotifyData, "isPlaying" | "progressMs" | "durationMs">;

const spotifyPlaceholder = "https://open.spotify.com";

/**
 * Hand-picked tracks shown when nothing is playing on Spotify.
 * Placeholder entries: replace with real tracks. An empty `albumImageUrl`
 * falls back to the plain paper label.
 */
export const CRATE: CrateTrack[] = [
  {
    title: "Placeholder track one",
    artist: "Placeholder artist",
    album: "Placeholder album",
    albumImageUrl: SPOTIFY_MOCK_NOW_PLAYING.albumImageUrl,
    songUrl: spotifyPlaceholder,
    albumUrl: spotifyPlaceholder,
    artistUrl: spotifyPlaceholder,
    explicit: false
  },
  {
    title: "Placeholder track two, with a title long enough to wrap",
    artist: "Placeholder artist",
    album: "Placeholder album",
    albumImageUrl: "",
    songUrl: spotifyPlaceholder,
    albumUrl: spotifyPlaceholder,
    artistUrl: spotifyPlaceholder,
    explicit: true
  },
  {
    title: "Placeholder track three",
    artist: "Placeholder artist",
    album: "Placeholder album",
    albumImageUrl: "",
    songUrl: spotifyPlaceholder,
    albumUrl: spotifyPlaceholder,
    artistUrl: spotifyPlaceholder,
    explicit: false
  }
];

export function pickFromCrate(): CrateTrack {
  return CRATE[Math.floor(Math.random() * CRATE.length)];
}
