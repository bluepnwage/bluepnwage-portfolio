"use client";

import { useEffect, useId, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { defaultStudyParams } from "util/wrapped-shader/params";
import { createRenderer, type LiquidRenderer } from "util/wrapped-shader/renderer";

export type LiquidHandle = {
  setTime: (next: number) => void;
};

export function Liquid({
  study,
  className = "proto-liquid",
  clock = "live",
  time = 7.2,
  onBind
}: {
  study: number;
  className?: string;
  clock?: "live" | "still" | "scrub";
  time?: number;
  onBind?: (handle: LiquidHandle) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<Extract<LiquidRenderer, { ok: true }> | null>(null);
  const idRef = useRef(0);
  const studyRef = useRef(study);
  const onBindRef = useRef(onBind);
  const reactId = useId();
  const reduced = useReducedMotion() === true;
  studyRef.current = study;
  onBindRef.current = onBind;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const renderer = createRenderer();
    if (!renderer.ok) return;
    rendererRef.current = renderer;
    if (idRef.current === 0) idRef.current = Math.abs(hashId(reactId)) + 1;
    const id = idRef.current;
    renderer.setReduced(reduced);
    renderer.setClock(clock === "live" && !reduced);
    renderer.setTime(time);
    renderer.register({
      id,
      canvas,
      ctx,
      study: studyRef.current,
      visible: true,
      params: defaultStudyParams
    });
    onBindRef.current?.({ setTime: (next) => renderer.setTime(next) });

    return () => {
      renderer.destroy();
      rendererRef.current = null;
    };
  }, [reactId, clock, time]);

  useEffect(() => {
    rendererRef.current?.setStudy(idRef.current, study);
  }, [study]);

  useEffect(() => {
    const renderer = rendererRef.current;
    if (!renderer) return;
    renderer.setReduced(reduced);
    if (reduced) renderer.setClock(false);
    else renderer.setClock(clock === "live");
  }, [reduced, clock]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
}

function hashId(value: string) {
  let h = 0;
  for (let i = 0; i < value.length; i++) h = (h * 31 + value.charCodeAt(i)) | 0;
  return h;
}
