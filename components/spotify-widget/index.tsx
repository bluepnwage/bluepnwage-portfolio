"use client";
import useSWR, { type Fetcher } from "swr";
import { RegularWidget } from "./regular-widget";
import { WidgetBar } from "./widget-bar";
import { SpotifyData } from "interfaces";
import { CurrentMSProvider } from "./current-provider";

const fetcher: Fetcher<SpotifyData> = (url: string) =>
  fetch(url)
    .then((res) => res.json())
    .then((data) => data);

const refreshInterval = 1000 * 30;

export function SpotifyWidget() {
  const { data } = useSWR("/api/spotify", fetcher, {
    refreshInterval
  });

  if (!data) return null;
  if (!data.isPlaying) return null;

  return (
    <CurrentMSProvider
      key={`${data.durationMs}`}
      ms={data.progressMs}
      totalDuration={data.durationMs}
    >
      <RegularWidget {...data}>
        <WidgetBar />
      </RegularWidget>
    </CurrentMSProvider>
  );
}