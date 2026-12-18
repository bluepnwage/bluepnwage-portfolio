"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useSpotify } from "util/use-spotify";
import { CRATE, type CrateTrack } from "app/proto/404/crate";
import { PLATES, type Plate } from "./plates";
import { RadioScreen, slotStyle } from "./radio-lcd";
import "./studio.css";

function readIndex() {
  const raw = parseInt(new URLSearchParams(location.search).get("p") || String(PLATES[0].n), 10);
  const found = PLATES.findIndex((plate) => plate.n === raw);
  return found >= 0 ? found : 0;
}

export function Gallery({ displayClass }: { displayClass: string }) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  if (!mounted) return null;
  return <App displayClass={displayClass} />;
}

function App({ displayClass }: { displayClass: string }) {
  const [current, setCurrent] = useState(readIndex);
  const { data } = useSpotify();
  const live = data?.isPlaying ? data : null;
  const track: CrateTrack = live ?? CRATE[0];

  function pickPlate(index: number) {
    if (index < 0 || index >= PLATES.length) return;
    setCurrent(index);
    const url = new URL(location.href);
    url.searchParams.set("p", String(PLATES[index].n));
    history.replaceState(null, "", url);
    document.getElementById(`plate-${PLATES[index].n}`)?.scrollIntoView({
      block: "start"
    });
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const num = parseInt(event.key, 10);
      if (num >= 1 && num <= PLATES.length) pickPlate(num - 1);
      if (event.key === "ArrowRight") pickPlate((current + 1) % PLATES.length);
      else if (event.key === "ArrowLeft") pickPlate((current - 1 + PLATES.length) % PLATES.length);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [current]);

  return (
    <div className={`lab-studio ${displayClass}`}>
      <div className="lab-studio-inner">
        <header className="lab-studio-header">
          <div>
            <p className="lab-studio-kicker">
              <Link href="/lab">Lab</Link>
            </p>
            <h1>Studio plates</h1>
          </div>
          <p>
            404 on the center screen. What’s playing on the second. Scroll the set, or use the arrows.
          </p>
        </header>

        <ul className="lab-studio-grid">
          {PLATES.map((item, index) => (
            <li key={item.slug}>
              <button
                type="button"
                className="lab-studio-thumb"
                aria-pressed={current === index}
                aria-label={`${String(item.n).padStart(2, "0")} ${item.name}`}
                onClick={() => pickPlate(index)}
              >
                <img src={`/lab/studio/${item.slug}.jpg`} alt="" />
                <span aria-hidden="true">{String(item.n).padStart(2, "0")}</span>
              </button>
            </li>
          ))}
        </ul>

        {PLATES.map((plate, index) => (
          <figure
            className="lab-studio-stage"
            id={`plate-${plate.n}`}
            key={plate.slug}
          >
            <PlateFrame
              plate={plate}
              track={track}
              live={Boolean(live)}
              selected={current === index}
            />
            <figcaption className="lab-studio-caption">
              <p>
                <span className="lab-studio-num">{String(plate.n).padStart(2, "0")}</span>
                <strong>{plate.name}</strong>
              </p>
              <p>{plate.from}</p>
              {plate.mode === "radio" ? (
                <dl>
                  <div>
                    <dt>Screen</dt>
                    <dd>404.fm + now playing</dd>
                  </div>
                </dl>
              ) : (
                <dl>
                  <div>
                    <dt>404</dt>
                    <dd>{plate.four}</dd>
                  </div>
                  <div>
                    <dt>Playing</dt>
                    <dd>{plate.playing}</dd>
                  </div>
                </dl>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function PlateFrame({
  plate,
  track,
  live,
  selected
}: {
  plate: Plate;
  track: CrateTrack;
  live: boolean;
  selected: boolean;
}) {
  return (
    <div
      className="lab-studio-frame"
      data-selected={selected ? "" : undefined}
    >
      <img
        src={`/lab/studio/${plate.slug}.jpg`}
        alt=""
      />
      {plate.mode === "radio" ? (
        <RadioScreen
          slot={plate.playSlot}
          track={track}
          live={live}
        />
      ) : (
        <>
          <div
            className="lab-studio-glass lab-studio-glass--404"
            style={slotStyle(plate.fourSlot)}
          >
            <div className="lab-studio-glass-in">
              <p className="lab-studio-404-code">404</p>
              <p className="lab-studio-404-msg">Page not found</p>
              <p className="lab-studio-404-links">
                <Link href="/">Home</Link>
                <Link href="/lab">Lab</Link>
              </p>
            </div>
          </div>
          <div
            className="lab-studio-glass lab-studio-glass--now"
            style={slotStyle(plate.playSlot)}
            role="status"
            aria-live="polite"
          >
            <div className="lab-studio-glass-in">
              <Cover url={track.albumImageUrl} />
              <div className="lab-studio-now-meta">
                <p className="lab-studio-now-kicker">{live ? "Live" : "Off air"}</p>
                <p className="lab-studio-now-title" title={track.title}>
                  <a
                    href={track.songUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {track.title}
                  </a>
                </p>
                <p className="lab-studio-now-artist" title={track.artist}>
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
        </>
      )}
    </div>
  );
}

function Cover({ url }: { url: string }) {
  const [failed, setFailed] = useState(false);
  if (!url || failed) return <span className="lab-studio-art lab-studio-art--empty" />;
  return (
    <span className="lab-studio-art">
      <img
        src={url}
        alt=""
        decoding="async"
        onError={() => setFailed(true)}
      />
    </span>
  );
}
