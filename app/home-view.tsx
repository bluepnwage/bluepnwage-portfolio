"use client";

import { useSpotify } from "util/use-spotify";
import { WASH_BG_DEFAULTS, WIDGET_BG_DEFAULTS } from "./proto/home/background-defaults";
import { Page } from "./proto/home/chrome";
import { FRINGE_STUDY } from "./proto/home/content";
import { DeckCards, DeckPlayer } from "./proto/home/deck";
import { FringeField, FringeTile } from "./proto/home/fringe-field";
import {
  GROUND_COLOR_DEFAULTS,
  WIDGET_GROUND_DEFAULT,
  shaderParamsWithGround
} from "./proto/home/ground-color";
import { PosterChrome } from "./proto/home/poster";
import "./proto/home/home.css";

const GROUND = GROUND_COLOR_DEFAULTS[2];
const GROUND_PARAMS = shaderParamsWithGround(WASH_BG_DEFAULTS, GROUND);
const WIDGET_PARAMS = shaderParamsWithGround(WIDGET_BG_DEFAULTS, WIDGET_GROUND_DEFAULT);

export function HomeView({ displayClass }: { displayClass: string }) {
  const { data } = useSpotify();
  const playing = Boolean(data?.isPlaying);

  return (
    <FringeField>
      <Page
        displayClass={displayClass}
        kind="deck"
        direction="wash"
        groundColor={GROUND}
        homeHref="/"
        player={playing}
        ground={
          <FringeTile
            className="wrap-ground-canvas"
            study={FRINGE_STUDY}
            params={GROUND_PARAMS}
            alwaysVisible
          />
        }
      >
        <PosterChrome />
        {playing && data ? (
          <DeckPlayer
            params={WIDGET_PARAMS}
            data={data}
          />
        ) : null}
        <DeckCards />
      </Page>
    </FringeField>
  );
}