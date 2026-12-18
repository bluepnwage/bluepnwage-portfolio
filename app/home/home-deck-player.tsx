"use client";

import { useSpotify } from "util/use-spotify";
import { WIDGET_BG_DEFAULTS } from "./background-defaults";
import { BillboardPlayer } from "./deck";
import { WIDGET_GROUND_DEFAULT, shaderParamsWithGround } from "./ground-color";

const WIDGET_PARAMS = shaderParamsWithGround(WIDGET_BG_DEFAULTS, WIDGET_GROUND_DEFAULT);

export function HomeDeckPlayer() {
  const { data } = useSpotify();

  if (!data?.isPlaying) return null;

  return (
    <div className="wrap-home-player">
      <BillboardPlayer
        params={WIDGET_PARAMS}
        data={data}
      />
    </div>
  );
}