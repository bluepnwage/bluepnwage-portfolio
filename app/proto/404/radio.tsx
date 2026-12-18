"use client";

import Link from "next/link";
import { useState } from "react";
import { useSpotify } from "util/use-spotify";
import { pickFromCrate, type CrateTrack } from "./crate";

const STATION = "404.fm";
const KEYS_PER_SIDE = 4;

export function Radio() {
  const [pick] = useState(pickFromCrate);
  const { data } = useSpotify();
  const live = data?.isPlaying ? data : null;
  const track: CrateTrack = live ?? pick;
  const status = live ? "Live" : "Off air";

  return (
    <div
      className="nf-radio"
      data-live={live ? "" : undefined}
    >
      <a
        className="nf-skip"
        href="#nf-radio-screen"
      >
        Skip to content
      </a>
      <div className="nf-radio-body">
        <h1 className="nf-sr">404, page not found</h1>
        <div className="nf-radio-unit">
          <span
            className="nf-radio-top"
            aria-hidden="true"
          />
          <div className="nf-radio-face">
            <span
              className="nf-radio-speaker"
              aria-hidden="true"
            />
            <div className="nf-radio-console">
              <span
                className="nf-radio-slot"
                aria-hidden="true"
              />
              <div className="nf-radio-deck">
                <div className="nf-radio-side">
                  <span className="nf-radio-live">
                    <span className="nf-sr">{status}</span>
                  </span>
                  <span
                    className="nf-radio-sensor"
                    aria-hidden="true"
                  />
                </div>
                <div
                  className="nf-radio-screen"
                  id="nf-radio-screen"
                  role="status"
                  aria-live="polite"
                >
                  <p className="nf-radio-head">
                    <span className="nf-radio-station">{STATION}</span>
                    <span className="nf-radio-status">{status}</span>
                  </p>
                  <div
                    className="nf-radio-now"
                    key={`${track.songUrl}-${track.title}`}
                  >
                    <Cover
                      key={track.albumImageUrl}
                      url={track.albumImageUrl}
                    />
                    <div className="nf-radio-meta">
                      <p
                        className="nf-radio-title"
                        title={track.title}
                      >
                        <a
                          href={track.songUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {track.title}
                        </a>
                      </p>
                      <p
                        className="nf-radio-artist"
                        title={track.artist}
                      >
                        <a
                          href={track.artistUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {track.artist}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
                <span
                  className="nf-radio-knob"
                  aria-hidden="true"
                />
              </div>
              <div
                className="nf-radio-keys"
                aria-hidden="true"
              >
                <Keys />
                <span className="nf-radio-plate">{STATION}</span>
                <Keys />
              </div>
            </div>
            <span
              className="nf-radio-speaker"
              aria-hidden="true"
            />
          </div>
          <div
            className="nf-radio-feet"
            aria-hidden="true"
          >
            <span />
            <span />
          </div>
        </div>
        <ul className="nf-radio-links">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/lab">Lab</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Keys() {
  return (
    <>
      {Array.from({ length: KEYS_PER_SIDE }, (_, i) => (
        <span
          className="nf-radio-key"
          key={i}
        />
      ))}
    </>
  );
}

/** Album art over the station wordmark, which shows when there is no cover or it fails to load. */
function Cover({ url }: { url: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <span
      className="nf-radio-art"
      aria-hidden="true"
    >
      <span className="nf-radio-art-mark">{STATION}</span>
      {url && !failed ? (
        <img
          src={url}
          alt=""
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : null}
    </span>
  );
}
