"use client";

import { useId, useMemo, useRef, useState, type CSSProperties } from "react";
import { FringeTile } from "app/home/fringe-field";
import { MISSING_PATH, PLACES, WASH, warpFromPointer, type Place } from "./shared";

export function Atlas() {
  const searchId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [hot, setHot] = useState<number | null>(null);

  const q = query.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!q) return PLACES;
    return PLACES.filter((place) => {
      const hay = `${place.label} ${place.blurb} ${place.name}`.toLowerCase();
      return hay.includes(q);
    });
  }, [q]);

  return (
    <div className="nf-atlas">
      <a
        className="nf-skip"
        href="#nf-atlas-grid"
      >
        Skip to pages
      </a>
      <header className="nf-atlas-head">
        <p className="nf-kicker">404</p>
        <h1 className="nf-title">This path isn’t a study.</h1>
        <p className="nf-lede">
          Nothing on this site answers that URL. Search the pages that do exist,
          or open a study below.
        </p>
        <p className="nf-path">{MISSING_PATH}</p>
      </header>
      <form
        className="nf-atlas-search"
        onSubmit={(event) => event.preventDefault()}
      >
        <label htmlFor={searchId}>
          <span>Find a page</span>
        </label>
        <div className="nf-atlas-field">
          <input
            ref={inputRef}
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Home, lab, recipes, flag…"
            autoComplete="off"
            spellCheck={false}
            autoCorrect="off"
            data-1p-ignore
            data-lpignore="true"
          />
          {query ? (
            <button
              type="button"
              className="nf-atlas-clear"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
            >
              ×
            </button>
          ) : null}
        </div>
      </form>
      {matches.length === 0 ? (
        <div className="nf-atlas-empty">
          <p>No page matches “{query.trim()}”. Try lab, recipes, or flag.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
          >
            Clear search
          </button>
        </div>
      ) : (
        <ul
          className="nf-atlas-grid"
          id="nf-atlas-grid"
        >
          {matches.map((place, i) => (
            <li
              key={place.href}
              className="nf-atlas-card"
              style={{ "--i": i } as CSSProperties}
            >
              <Tile
                place={place}
                index={i}
                hot={hot === i}
                onHot={(next) => setHot(next ? i : null)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Tile({
  place,
  index,
  hot,
  onHot
}: {
  place: Place;
  index: number;
  hot: boolean;
  onHot: (next: boolean) => void;
}) {
  const params = hot ? warpFromPointer(0.82, 0.35, WASH) : WASH;
  const n = String(index + 1).padStart(2, "0");

  return (
    <>
      <a
        className="nf-atlas-frame"
        href={place.href}
        aria-label={place.internal ? place.label : `${place.label} (opens in a new tab)`}
        {...(place.internal ? {} : { rel: "noreferrer", target: "_blank" })}
        onPointerEnter={() => onHot(true)}
        onPointerLeave={() => onHot(false)}
      >
        <FringeTile
          className="nf-liquid"
          study={place.study}
          params={params}
        />
        <span
          className="nf-atlas-num"
          aria-hidden="true"
        >
          {n}
        </span>
      </a>
      <div className="nf-atlas-caption">
        <strong>{place.label}</strong>
        <small>
          {place.name} — {place.blurb}
        </small>
      </div>
    </>
  );
}
