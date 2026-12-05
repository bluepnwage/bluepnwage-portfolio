"use client";

import { useState } from "react";
import {
  ExpandButton,
  ExplicitBadge,
  FadeBlock,
  FringeShell,
  ProgressBar,
  SpotifyLogo,
  type PlayerProps
} from "./shared";

export function Well({ data, study, displayClass }: PlayerProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <FringeShell
      data={data}
      study={study}
      expanded={expanded}
      className="proto-well"
      displayClass={displayClass}
    >
      <div className="proto-well-body">
        <div className="proto-well-top">
          <p className="proto-kicker">
            <span className="inline-flex items-center gap-2">
              <SpotifyLogo />
              Currently playing
            </span>
          </p>
          <ExpandButton
            expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          />
        </div>
        <div className="proto-well-row">
          <a
            href={data.albumUrl}
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={data.albumImageUrl}
              alt={`${data.album} cover`}
              width={expanded ? 280 : 72}
              height={expanded ? 280 : 72}
              className="proto-art"
            />
          </a>
          <div className="proto-well-copy">
            <p
              className="proto-title"
              title={data.title}
            >
              <a
                href={data.songUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2"
              >
                {data.title}
                {data.explicit && <ExplicitBadge />}
              </a>
            </p>
            <p className="proto-artist">
              <a
                href={data.artistUrl}
                target="_blank"
                rel="noreferrer"
              >
                {data.artist}
              </a>
            </p>
          </div>
        </div>
        <FadeBlock show={expanded}>
          <ProgressBar />
        </FadeBlock>
      </div>
    </FringeShell>
  );
}
