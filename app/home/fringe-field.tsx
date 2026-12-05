"use client";

import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { defaultStudyParams, type StudyParams } from "util/wrapped-shader/params";
import { createRenderer, type LiquidRenderer } from "util/wrapped-shader/renderer";
import { FRINGE_STUDY } from "./content";

const RendererContext = createContext<Extract<LiquidRenderer, { ok: true }> | null>(null);

export function FringeField({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion() === true;
  const [renderer, setRenderer] = useState<Extract<LiquidRenderer, { ok: true }> | null>(null);

  useEffect(() => {
    const next = createRenderer();
    if (!next.ok) return;
    next.setReduced(reduced);
    next.setClock(!reduced);
    setRenderer(next);
    return () => next.destroy();
  }, [reduced]);

  return <RendererContext.Provider value={renderer}>{children}</RendererContext.Provider>;
}

export function FringeTile({
  className,
  study = FRINGE_STUDY,
  params = defaultStudyParams,
  alwaysVisible = false
}: {
  className?: string;
  study?: number;
  params?: StudyParams;
  alwaysVisible?: boolean;
}) {
  const renderer = useContext(RendererContext);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reactId = useId();
  const idRef = useRef(0);
  const studyRef = useRef(study);
  const paramsRef = useRef(params);
  studyRef.current = study;
  paramsRef.current = params;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !renderer) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (idRef.current === 0) idRef.current = Math.abs(hashId(reactId)) + 1;
    const id = idRef.current;
    renderer.register({
      id,
      canvas,
      ctx,
      study: studyRef.current,
      visible: alwaysVisible,
      params: paramsRef.current
    });
    const observer = new IntersectionObserver(
      ([entry]) => {
        renderer.setVisible(id, entry.isIntersecting || alwaysVisible);
      },
      { rootMargin: "120px" }
    );
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      renderer.unregister(id);
    };
  }, [renderer, reactId, alwaysVisible]);

  useEffect(() => {
    if (!renderer || idRef.current === 0) return;
    renderer.setStudy(idRef.current, study);
  }, [renderer, study]);

  useEffect(() => {
    if (!renderer || idRef.current === 0) return;
    renderer.setParams(idRef.current, params);
  }, [renderer, params]);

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
