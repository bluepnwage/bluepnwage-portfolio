"use client";

import { useState, type CSSProperties } from "react";
import { FringeTile } from "app/home/fringe-field";
import { MISSING_PATH, PLACES, WASH, warpFromPointer, type StudyParams } from "./shared";

const DIGITS = [
  { glyph: "4", place: PLACES[0], study: 14 },
  { glyph: "0", place: PLACES[1], study: 44 },
  { glyph: "4", place: PLACES[2], study: 43 }
] as const;

export function Glyph() {
  const [focus, setFocus] = useState(0);
  const [params, setParams] = useState<StudyParams[]>([WASH, WASH, WASH]);
  const current = DIGITS[focus];

  function warpDigit(i: number, event: React.PointerEvent<HTMLAnchorElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    const next = warpFromPointer(nx, ny, WASH);
    setParams((all) => all.map((item, j) => (j === i ? next : item)));
  }

  return (
    <div className="nf-glyph">
      <a
        className="nf-skip"
        href="#nf-glyph-copy"
      >
        Skip to content
      </a>
      <p className="nf-kicker">404</p>
      <ul
        className="nf-glyph-row"
        aria-label="404, each digit is a page"
      >
        {DIGITS.map((digit, i) => (
          <li
            key={`${digit.glyph}-${digit.place.href}`}
            style={{ "--i": i } as CSSProperties}
          >
            <a
              className="nf-glyph-digit"
              href={digit.place.href}
              aria-label={`${digit.glyph}, ${digit.place.label}`}
              onPointerEnter={() => setFocus(i)}
              onFocus={() => setFocus(i)}
              onPointerMove={(event) => warpDigit(i, event)}
            >
              <span className="nf-glyph-fill" aria-hidden="true">
                {digit.glyph}
              </span>
              <FringeTile
                className="nf-liquid"
                study={digit.study}
                params={params[i]}
                alwaysVisible
              />
              <span className="nf-glyph-edge" aria-hidden="true">
                {digit.glyph}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div
        className="nf-glyph-copy"
        id="nf-glyph-copy"
      >
        <h1 className="nf-title">This page was never drawn.</h1>
        <p
          className="nf-glyph-live"
          aria-live="polite"
        >
          {current.place.label} — {current.place.blurb}
        </p>
        <p className="nf-path">{MISSING_PATH}</p>
        <p className="nf-glyph-hint">Each digit is a way out. Move over one to warp it.</p>
        <ul className="nf-links">
          {DIGITS.map((digit) => (
            <li key={digit.place.href}>
              <a href={digit.place.href}>{digit.place.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
