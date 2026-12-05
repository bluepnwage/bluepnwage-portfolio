"use client";

import type { StudyParams } from "util/wrapped-shader/params";
import { WASH_BG_DEFAULTS } from "./background-defaults";
import { Page } from "./chrome";
import { FRINGE_STUDY } from "./content";
import { DeckCards, DeckPlayer } from "./deck";
import { FringeField, FringeTile } from "./fringe-field";
import type { GroundColor } from "./ground-color";
import { PosterChrome } from "./poster";

export function Wash({
  displayClass,
  groundColor,
  params = WASH_BG_DEFAULTS,
  widgetParams
}: {
  displayClass: string;
  groundColor: GroundColor;
  params?: StudyParams;
  widgetParams?: StudyParams;
}) {
  return (
    <FringeField>
      <Page
        displayClass={displayClass}
        kind="deck"
        direction="wash"
        groundColor={groundColor}
        ground={
          <FringeTile
            className="wrap-ground-canvas"
            study={FRINGE_STUDY}
            params={params}
            alwaysVisible
          />
        }
      >
        <PosterChrome />
        <DeckPlayer params={widgetParams} />
        <DeckCards />
      </Page>
    </FringeField>
  );
}
