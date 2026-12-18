"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { FringeField } from "app/home/fringe-field";
import { Atlas } from "./atlas";
import { Curtain } from "./curtain";
import { Glyph } from "./glyph";
import { Picker } from "./picker";
import { Radio } from "./radio";
import { Spin } from "./spin";
import "./proto.css";

const VARIANTS = [
  { name: "Curtain", render: () => <Curtain /> },
  { name: "Atlas", render: () => <Atlas /> },
  { name: "Glyph", render: () => <Glyph /> },
  { name: "Spin", render: () => <Spin /> },
  { name: "Radio", render: () => <Radio /> }
];

function readIndex() {
  const raw = parseInt(new URLSearchParams(location.search).get("v") || "1", 10);
  if (Number.isNaN(raw)) return 0;
  return Math.min(VARIANTS.length, Math.max(1, raw)) - 1;
}

export function Harness({ displayClass }: { displayClass: string }) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  if (!mounted) return null;
  return createPortal(<App displayClass={displayClass} />, document.body);
}

function App({ displayClass }: { displayClass: string }) {
  const [current, setCurrent] = useState(readIndex);
  const [tick, setTick] = useState(0);
  const [ready, setReady] = useState(false);

  function pick(index: number) {
    if (index < 0 || index >= VARIANTS.length) return;
    setCurrent(index);
    const url = new URL(location.href);
    url.searchParams.set("v", String(index + 1));
    history.replaceState(null, "", url);
  }

  function replay() {
    setTick((n) => n + 1);
  }

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setReady(true));
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const num = parseInt(event.key, 10);
      if (num >= 1 && num <= VARIANTS.length) pick(num - 1);
      else if (event.key === "ArrowRight") pick((current + 1) % VARIANTS.length);
      else if (event.key === "ArrowLeft") pick((current - 1 + VARIANTS.length) % VARIANTS.length);
      else if (event.key === "r" || event.key === "R") replay();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [current]);

  const Variant = VARIANTS[current].render;

  return (
    <FringeField>
      <div className={`nf ${displayClass}`}>
        <Stage key={`${current}-${tick}`}>
          <Variant />
        </Stage>
        <Picker
          names={VARIANTS.map((v) => v.name)}
          current={current}
          ready={ready}
          onPick={pick}
          onReplay={replay}
        />
      </div>
    </FringeField>
  );
}

function Stage({ children }: { children: ReactNode }) {
  return children;
}
