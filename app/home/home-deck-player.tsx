"use client";

import { useSpotify } from "util/use-spotify";
import { SPOTIFY_MOCK_NOW_PLAYING } from "util/spotify-mock";
import { WIDGET_BG_DEFAULTS } from "./background-defaults";
import { BillboardPlayer } from "./deck";
import { WIDGET_GROUND_DEFAULT, shaderParamsWithGround } from "./ground-color";

const WIDGET_PARAMS = shaderParamsWithGround(WIDGET_BG_DEFAULTS, WIDGET_GROUND_DEFAULT);

export function HomeDeckPlayer() {
  const { data } = useSpotify();
  const playerData = data?.isPlaying ? data : SPOTIFY_MOCK_NOW_PLAYING;

  return (
    <div className="wrap-home-player">
      <BillboardPlayer
        params={WIDGET_PARAMS}
        data={playerData}
      />
    </div>
  );
}