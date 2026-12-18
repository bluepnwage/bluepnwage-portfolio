"use client";

import { useState, useSyncExternalStore, type MouseEvent } from "react";
import { useSpotify } from "util/use-spotify";
import { pickFromCrate } from "app/proto/404/crate";
import { DECK } from "app/lab/studio/plates";
import { RadioScreen } from "app/lab/studio/radio-lcd";
import "app/lab/studio/studio.css";
import "./view.css";

export function Missing({ displayClass }: { displayClass: string }) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  if (!mounted) return null;
  return <Deck displayClass={displayClass} />;
}

function leaveMissing(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  window.location.assign(event.currentTarget.href);
}

function Deck({ displayClass }: { displayClass: string }) {
  const [pick] = useState(pickFromCrate);
  const { data } = useSpotify();
  const live = data?.isPlaying ? data : null;
  const track = live ?? pick;

  return (
    <div className={`nf-deck ${displayClass}`}>
      <a
        className="nf-deck-skip"
        href="#nf-deck-links"
      >
        Skip to links
      </a>
      <h1 className="nf-deck-sr">404, page not found</h1>
      <div className="nf-deck-frame">
        <img
          src={`/lab/studio/${DECK.slug}.jpg`}
          alt=""
        />
        <RadioScreen
          slot={DECK.playSlot}
          track={track}
          live={Boolean(live)}
          screenId="nf-deck-screen"
        />
        <ul
          className="nf-deck-links"
          id="nf-deck-links"
        >
          <li>
            <a
              href="/"
              onClick={leaveMissing}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="/lab"
              onClick={leaveMissing}
            >
              Lab
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
