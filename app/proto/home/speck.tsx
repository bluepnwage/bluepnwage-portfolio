"use client";

import type { StudyParams } from "util/wrapped-shader/params";
import { Page } from "./chrome";
import type { GroundColor } from "./ground-color";
import { DeckCards, DeckPlayer } from "./deck";
import { FringeField } from "./fringe-field";
import { PosterChrome } from "./poster";

export function Speck({
  displayClass,
  groundColor,
  widgetParams
}: {
  displayClass: string;
  groundColor: GroundColor;
  widgetParams?: StudyParams;
}) {
  return (
    <Page
      displayClass={displayClass}
      kind="deck"
      direction="speck"
      groundColor={groundColor}
      ground={
        <div
          className="wrap-ground wrap-ground-speck"
          aria-hidden="true"
        />
      }
    >
      <FringeField>
        <PosterChrome />
        <DeckPlayer params={widgetParams} />
        <DeckCards />
      </FringeField>
    </Page>
  );
}
