import { WASH_BG_DEFAULTS } from "./home/background-defaults";
import { Page } from "./home/chrome";
import { FRINGE_STUDY } from "./home/content";
import { DeckCards } from "./home/deck";
import { FringeField, FringeTile } from "./home/fringe-field";
import { HomeDeckPlayer } from "./home/home-deck-player";
import { GROUND_COLOR_DEFAULTS, shaderParamsWithGround } from "./home/ground-color";
import { PosterChrome } from "./home/poster";
import "./home/home.css";

const GROUND = GROUND_COLOR_DEFAULTS[2];
const GROUND_PARAMS = shaderParamsWithGround(WASH_BG_DEFAULTS, GROUND);

export function HomeView({ displayClass }: { displayClass: string }) {
  return (
    <FringeField>
      <Page
        displayClass={displayClass}
        kind="deck"
        direction="wash"
        groundColor={GROUND}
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
        <HomeDeckPlayer />
        <DeckCards />
      </Page>
    </FringeField>
  );
}