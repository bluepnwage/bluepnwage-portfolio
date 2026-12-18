"use client";

import { FringeTile } from "app/home/fringe-field";
import { WASH_BG_DEFAULTS } from "app/home/background-defaults";
import { FRINGE_STUDY } from "app/home/content";
import { GROUND_COLOR_DEFAULTS, shaderParamsWithGround } from "app/home/ground-color";

const GROUND = GROUND_COLOR_DEFAULTS[2];
const GROUND_PARAMS = shaderParamsWithGround(WASH_BG_DEFAULTS, GROUND);

export function Curtain() {
  return (
    <div className="nf-curtain">
      <a
        className="nf-skip"
        href="#nf-curtain-copy"
      >
        Skip to content
      </a>
      <FringeTile
        className="nf-curtain-ground"
        study={FRINGE_STUDY}
        params={GROUND_PARAMS}
        alwaysVisible
      />
      <div
        className="nf-curtain-speck"
        aria-hidden="true"
      />
      <div
        className="nf-curtain-copy"
        id="nf-curtain-copy"
      >
        <p className="nf-curtain-kicker">This page isn’t here</p>
        <h1 className="nf-curtain-num">
          <span
            className="nf-curtain-num-glow"
            aria-hidden="true"
          >
            404
          </span>
          404
        </h1>
        <p className="nf-curtain-lede">
          Nothing on this site matches that address.
        </p>
        <ul className="nf-curtain-links">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/lab">Lab</a>
          </li>
        </ul>
      </div>
    </div>
  );
}