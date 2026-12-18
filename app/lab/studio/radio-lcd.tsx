"use client";

import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties
} from "react";
import type { CrateTrack } from "app/proto/404/crate";
import type { Slot } from "./plates";

export const STATION = "404.fm";

export function slotStyle(slot: Slot): CSSProperties {
  return {
    top: `${slot.top}%`,
    left: `${slot.left}%`,
    right: `${100 - slot.left - slot.width}%`,
    bottom: `${100 - slot.top - slot.height}%`
  };
}

export function RadioScreen({
  slot,
  track,
  live,
  screenId
}: {
  slot: Slot;
  track: CrateTrack;
  live: boolean;
  screenId?: string;
}) {
  return (
    <div
      className="lab-studio-glass lab-studio-glass--fm"
      style={slotStyle(slot)}
      data-live={live ? "" : undefined}
      id={screenId}
      role="status"
      aria-live="polite"
    >
      <div className="lab-studio-glass-in">
        <p className="lab-studio-fm-head">
          <span className="lab-studio-fm-station">{STATION}</span>
          <span className="lab-studio-fm-status">{live ? "Live" : "Off air"}</span>
        </p>
        <div className="lab-studio-fm-now">
          <FmCover url={track.albumImageUrl} />
          <div className="lab-studio-fm-meta">
            <MarqueeLine
              className="lab-studio-fm-title"
              href={track.songUrl}
              text={track.title}
            />
            <MarqueeLine
              className="lab-studio-fm-artist"
              href={track.artistUrl}
              text={track.artist}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function MarqueeLine({
  className,
  href,
  text
}: {
  className: string;
  href: string;
  text: string;
}) {
  const wrapRef = useRef<HTMLParagraphElement>(null);
  const [run, setRun] = useState(false);
  const [secs, setSecs] = useState(8);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const measure = () => {
      const item = wrap.querySelector<HTMLElement>("[data-copy='0']");
      const label = item?.querySelector("span");
      if (!item || !label) return;
      const over = label.offsetWidth > wrap.clientWidth + 2;
      setRun(over);
      if (over) {
        setSecs(Math.max(7, item.offsetWidth / 36));
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [text]);

  return (
    <p
      ref={wrapRef}
      className={`lab-studio-marquee ${className}`}
      title={text}
    >
      <span
        className="lab-studio-marquee-track"
        data-run={run ? "" : undefined}
        style={run ? { animationDuration: `${secs}s` } : undefined}
      >
        <a
          data-copy="0"
          className="lab-studio-marquee-item"
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          <span>{text}</span>
        </a>
        {run ? (
          <a
            className="lab-studio-marquee-item"
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-hidden="true"
            tabIndex={-1}
          >
            <span>{text}</span>
          </a>
        ) : null}
      </span>
    </p>
  );
}

function FmCover({ url }: { url: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <span
      className="lab-studio-fm-art"
      aria-hidden="true"
    >
      <span className="lab-studio-fm-art-mark">{STATION}</span>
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
