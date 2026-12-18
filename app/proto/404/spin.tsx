"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SpotifyLogo } from "app/home/spotify-player";
import { useSpotify } from "util/use-spotify";
import { pickFromCrate, type CrateTrack } from "./crate";

const MAX_YAW = 8;
const MAX_PITCH = 5;

export function Spin() {
  const [pick] = useState(pickFromCrate);
  const { data } = useSpotify();
  const live = data?.isPlaying ? data : null;
  const track: CrateTrack = live ?? pick;
  const stageRef = useStage();

  return (
    <div className="nf-spin">
      <a
        className="nf-skip"
        href="#nf-spin-copy"
      >
        Skip to content
      </a>
      <div
        className="nf-spin-speck"
        aria-hidden="true"
      />
      <div className="nf-spin-body">
        <h1 className="nf-sr">404, page not found</h1>
        <div
          className="nf-spin-stage"
          ref={stageRef}
          aria-hidden="true"
        >
          <div className="nf-spin-beam" />
          <div className="nf-spin-rig">
            <div className="nf-spin-table">
              <span className="nf-spin-shadow" />
              <span className="nf-spin-table-front" />
            </div>
            <div className="nf-spin-plinth">
              <span className="nf-spin-side nf-spin-side-l" />
              <span className="nf-spin-side nf-spin-side-r" />
              <div className="nf-spin-front">
                <span className="nf-spin-lamp" />
                <span className="nf-spin-readout">
                  404
                  <small>RPM</small>
                </span>
                <span className="nf-spin-knob" />
                <span className="nf-spin-knob" />
              </div>
              <span className="nf-spin-platter-skirt" />
              <span className="nf-spin-platter" />
              <div className="nf-spin-record">
                <div className="nf-spin-disc">
                  <span className="nf-spin-label">
                    <LabelArt url={track.albumImageUrl} />
                  </span>
                </div>
                <span className="nf-spin-sheen" />
              </div>
              <span className="nf-spin-spindle" />
              <span className="nf-spin-arm nf-spin-arm-shadow" />
              <span className="nf-spin-pivot" />
              <span className="nf-spin-post" />
              <span className="nf-spin-arm">
                <span className="nf-spin-weight" />
                <span className="nf-spin-head" />
              </span>
            </div>
          </div>
        </div>
        <div
          className="nf-spin-copy"
          id="nf-spin-copy"
        >
          <div
            className="nf-spin-track"
            key={`${track.songUrl}-${track.title}`}
          >
            <p className="nf-spin-kicker">
              <SpotifyLogo />
              {live ? "Now playing" : "From the crate"}
            </p>
            <p
              className="nf-spin-title"
              title={track.title}
            >
              <a
                href={track.songUrl}
                target="_blank"
                rel="noreferrer"
              >
                {track.title}
              </a>
              {track.explicit ? (
                <span
                  className="nf-spin-explicit"
                  role="img"
                  aria-label="Explicit"
                >
                  E
                </span>
              ) : null}
            </p>
            <p className="nf-spin-artist">
              <a
                href={track.artistUrl}
                target="_blank"
                rel="noreferrer"
              >
                {track.artist}
              </a>
              <span aria-hidden="true">{" \u2192 "}</span>
              <a
                href={track.albumUrl}
                target="_blank"
                rel="noreferrer"
              >
                {track.album}
              </a>
            </p>
          </div>
          <ul className="nf-spin-links">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/lab">Lab</Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Keeps the outgoing cover under the incoming one so a track change cross-fades. */
function LabelArt({ url }: { url: string }) {
  const [art, setArt] = useState({ current: url, previous: "" });
  if (art.current !== url) setArt({ current: url, previous: art.current });

  if (!art.current) return null;
  return (
    <>
      {art.previous ? (
        <Cover
          key={art.previous}
          url={art.previous}
        />
      ) : null}
      <Cover
        key={art.current}
        url={art.current}
      />
    </>
  );
}

function Cover({ url }: { url: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img
      className="nf-spin-art"
      src={url}
      alt=""
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

/** Pointer tilt (fine pointers only) and pausing the spin while the tab is hidden. */
function useStage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let nx = 0;
    let ny = 0;

    const write = () => {
      frame = 0;
      stage.style.setProperty("--ry", `${(nx * MAX_YAW).toFixed(2)}deg`);
      stage.style.setProperty("--rx", `${(-ny * MAX_PITCH).toFixed(2)}deg`);
    };

    const rest = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      stage.removeAttribute("data-tilting");
      stage.style.removeProperty("--ry");
      stage.style.removeProperty("--rx");
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !fine.matches || reduced.matches) return;
      const rect = stage.getBoundingClientRect();
      nx = clampUnit(((event.clientX - rect.left) / rect.width) * 2 - 1);
      ny = clampUnit(((event.clientY - rect.top) / rect.height) * 2 - 1);
      stage.setAttribute("data-tilting", "");
      if (!frame) frame = requestAnimationFrame(write);
    };

    const onVisibility = () => {
      stage.toggleAttribute("data-paused", document.hidden);
    };

    onVisibility();
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", rest);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", rest);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return ref;
}

function clampUnit(value: number) {
  return Math.min(1, Math.max(-1, value));
}
