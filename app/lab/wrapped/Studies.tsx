"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
import { defaultStudyParams, PARAM_SLIDERS, type StudyParams } from "util/wrapped-shader/params";
import { createRenderer, type LiquidRenderer } from "util/wrapped-shader/renderer";
import "./studies.css";

type Study = {
  n: number;
  name: string;
  from: string;
};

const STUDIES: Study[] = [
  { n: 1, name: "Curtain", from: "oil-slick ribbons on the top and bottom edges" },
  { n: 3, name: "Arm", from: "vortex cropped so a few arms enter one corner" },
  { n: 4, name: "Rain", from: "falling streaks" },
  { n: 6, name: "Snake", from: "one thick rainbow ribbon" },
  { n: 14, name: "Split", from: "a ribbon pulled apart in RGB" },
  { n: 25, name: "Fringe", from: "curtain, pulled apart in RGB" },
  { n: 33, name: "Split arm", from: "the vortex, pulled apart in RGB" },
  { n: 38, name: "Split rain", from: "streaks pulled apart in RGB" },
  { n: 41, name: "Sash", from: "a ribbon on the diagonal, pulled apart in RGB" },
  { n: 42, name: "Pillars", from: "curtain stood on its side, pulled apart in RGB" },
  { n: 43, name: "Braid", from: "two ribbons crossing, pulled apart in RGB" },
  { n: 44, name: "Loop", from: "the vortex closed into a ring, pulled apart in RGB" },
  { n: 45, name: "Drift", from: "streaks almost horizontal, pulled apart in RGB" }
];

const RendererContext = createContext<Extract<LiquidRenderer, { ok: true }> | null>(null);

function emptyParams(): Record<number, StudyParams> {
  return Object.fromEntries(STUDIES.map((study) => [study.n, { ...defaultStudyParams }]));
}

export function Studies({ displayClass }: { displayClass: string }) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const reduced = useReducedMotion() === true;
  const [renderer, setRenderer] = useState<LiquidRenderer | null>(null);
  const [selected, setSelected] = useState(STUDIES[0].n);
  const [paramsByStudy, setParamsByStudy] = useState(emptyParams);

  useEffect(() => {
    const next = createRenderer();
    const timer = window.setTimeout(() => setRenderer(next), 0);
    return () => {
      window.clearTimeout(timer);
      if (next.ok) next.destroy();
    };
  }, []);

  useEffect(() => {
    if (renderer && "setReduced" in renderer) renderer.setReduced(reduced);
  }, [renderer, reduced]);

  if (!mounted) return null;

  const ready = renderer && renderer.ok ? renderer : null;
  const error = renderer && !renderer.ok ? renderer.error : null;
  const selectedStudy = STUDIES.find((study) => study.n === selected) ?? STUDIES[0];
  const selectedParams = paramsByStudy[selectedStudy.n];

  function setParam(key: keyof StudyParams, value: number) {
    setParamsByStudy((current) => ({
      ...current,
      [selectedStudy.n]: { ...current[selectedStudy.n], [key]: value }
    }));
  }

  function resetSelected() {
    setParamsByStudy((current) => ({
      ...current,
      [selectedStudy.n]: { ...defaultStudyParams }
    }));
  }

  const tree = (
    <div className={`lab ${displayClass}`}>
      <div className="lab-inner">
        <header className="lab-header">
          <div>
            <p className="lab-kicker">
              <Link href="/lab">Lab</Link>
            </p>
            <h1>Thirteen studies.</h1>
          </div>
          <p>Click a study, then use the sliders. Reset returns that study to its original look.</p>
        </header>
        {error ? <p className="lab-error">{error}</p> : null}
        {ready ? (
          <RendererContext.Provider value={ready}>
            <div className="lab-grid">
              {STUDIES.map((study) => (
                <figure className="lab-card" key={study.n} id={`study-${study.n}`}>
                  <button
                    type="button"
                    className="lab-frame"
                    aria-label={`${String(study.n).padStart(2, "0")} ${study.name}`}
                    aria-pressed={selected === study.n}
                    onClick={() => setSelected(study.n)}
                  >
                    <StudyTile study={study.n} params={paramsByStudy[study.n]} />
                    <span className="lab-num" aria-hidden="true">
                      {String(study.n).padStart(2, "0")}
                    </span>
                  </button>
                  <figcaption className="lab-caption">
                    <strong>{study.name}</strong>
                    <small>{study.from}</small>
                  </figcaption>
                </figure>
              ))}
            </div>
            <form className="lab-panel" onSubmit={(event) => event.preventDefault()}>
              <div className="lab-panel-head">
                <p>
                  {String(selectedStudy.n).padStart(2, "0")} {selectedStudy.name}
                </p>
                <button type="button" className="lab-reset" onClick={resetSelected}>
                  Reset
                </button>
              </div>
              {PARAM_SLIDERS.map((slider) => {
                const id = `param-${slider.key}`;
                return (
                  <label key={slider.key} className="lab-slider" htmlFor={id}>
                    <span>
                      {slider.label}
                      <span className="lab-slider-value">{formatValue(selectedParams[slider.key])}</span>
                    </span>
                    <input
                      id={id}
                      type="range"
                      min={slider.min}
                      max={slider.max}
                      step={slider.step}
                      value={selectedParams[slider.key]}
                      onChange={(event) => setParam(slider.key, Number(event.target.value))}
                    />
                  </label>
                );
              })}
            </form>
          </RendererContext.Provider>
        ) : null}
      </div>
    </div>
  );

  return tree;
}

function StudyTile({ study, params }: { study: number; params: StudyParams }) {
  const renderer = useContext(RendererContext);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reactId = useId();
  const idRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !renderer) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (idRef.current === 0) idRef.current = Math.abs(hashId(reactId)) + 1;
    const id = idRef.current;
    renderer.register({ id, canvas, ctx, study, visible: false, params: defaultStudyParams });

    const observer = new IntersectionObserver(
      ([entry]) => {
        renderer.setVisible(id, entry.isIntersecting);
      },
      { rootMargin: "120px" }
    );
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      renderer.unregister(id);
    };
  }, [renderer, reactId, study]);

  useEffect(() => {
    if (!renderer || idRef.current === 0) return;
    renderer.setParams(idRef.current, params);
  }, [renderer, params]);

  return (
    <canvas
      ref={canvasRef}
      className="lab-canvas"
      aria-hidden="true"
    />
  );
}

function formatValue(value: number) {
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(value < 1 ? 3 : 2).replace(/\.?0+$/, "") || "0";
}

function hashId(value: string) {
  let h = 0;
  for (let i = 0; i < value.length; i++) h = (h * 31 + value.charCodeAt(i)) | 0;
  return h;
}
