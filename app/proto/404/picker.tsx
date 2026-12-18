"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import "./picker.css";

export function Picker({
  names,
  current,
  ready,
  onPick,
  onReplay
}: {
  names: string[];
  current: number;
  ready: boolean;
  onPick: (index: number) => void;
  onReplay: () => void;
}) {
  const pickerRef = useRef<HTMLElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function moveHighlight() {
    const picker = pickerRef.current;
    const highlight = highlightRef.current;
    const el = itemRefs.current[current];
    if (!picker || !highlight || !el) return;
    highlight.style.width = `${el.offsetWidth}px`;
    highlight.style.transform = `translateX(${el.offsetLeft}px)`;
  }

  useLayoutEffect(() => {
    moveHighlight();
  }, [current, names]);

  useEffect(() => {
    window.addEventListener("resize", moveHighlight);
    return () => window.removeEventListener("resize", moveHighlight);
  }, [current]);

  return (
    <nav
      ref={pickerRef}
      className="proto-picker"
      aria-label="Prototype variants"
      data-ready={ready ? "" : undefined}
    >
      <span
        ref={highlightRef}
        className="proto-picker-highlight"
        aria-hidden="true"
      />
      {names.map((name, i) => (
        <button
          key={name}
          type="button"
          className="proto-picker-item"
          ref={(node) => {
            itemRefs.current[i] = node;
          }}
          data-active={i === current ? "" : undefined}
          aria-current={i === current ? "true" : undefined}
          onClick={() => onPick(i)}
        >
          {name}
        </button>
      ))}
      <span
        className="proto-picker-divider"
        aria-hidden="true"
      />
      <button
        type="button"
        className="proto-picker-item proto-picker-replay"
        aria-label="Replay animation (R)"
        onClick={onReplay}
      >
        ↻
      </button>
    </nav>
  );
}
