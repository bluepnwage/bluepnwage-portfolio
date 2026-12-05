"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent
} from "react";
import { createPortal } from "react-dom";
import { Bio } from "components/bio/Bio";
import { Projects } from "components/projects";
import { StudyControls } from "./controls";
import { FIXTURE } from "./fixture";
import { DEFAULT_STUDY, parseStudyParam } from "./studies";
import { Well } from "./well";
import "./picker.css";
import "./proto.css";

const NAMES = ["Well"] as const;

export function Harness({ displayClass }: { displayClass: string }) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [replay, setReplay] = useState(0);
  const [study, setStudy] = useState(DEFAULT_STUDY);

  const select = useCallback((index: number) => {
    if (index < 0 || index >= NAMES.length) return;
    setCurrent(index);
    const url = new URL(window.location.href);
    url.searchParams.set("v", String(index + 1));
    history.replaceState(null, "", url);
  }, []);

  const remount = useCallback(() => {
    setReplay((n) => n + 1);
  }, []);

  const changeStudy = useCallback((n: number) => {
    setStudy(n);
    const url = new URL(window.location.href);
    url.searchParams.set("s", String(n));
    history.replaceState(null, "", url);
    rootRef.current?.style.setProperty("--study", String(n));
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const params = new URLSearchParams(window.location.search);
    const fromUrl = parseInt(params.get("v") || "1", 10);
    const index = Number.isFinite(fromUrl) ? Math.min(NAMES.length, Math.max(1, fromUrl)) - 1 : 0;
    setCurrent(index);
    changeStudy(parseStudyParam(params.get("s")));
  }, [changeStudy, mounted]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const num = parseInt(event.key, 10);
      if (num >= 1 && num <= NAMES.length) select(num - 1);
      else if (event.key === "ArrowRight") select((current + 1) % NAMES.length);
      else if (event.key === "ArrowLeft") select((current - 1 + NAMES.length) % NAMES.length);
      else if (event.key === "r" || event.key === "R") remount();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [current, remount, select]);

  if (!mounted) return null;

  const tree = (
    <div
      ref={rootRef}
      className="proto-spotify"
      style={{ "--study": study } as CSSProperties}
    >
      <h1 className="sr-only">Prototype: Well player, lab studies</h1>
      <div className="proto-spotify-context">
        <Bio />
        <Projects />
      </div>
      <div key={`${current}-${replay}`}>
        <Well
          data={FIXTURE}
          study={study}
          displayClass={displayClass}
        />
      </div>
      <Picker
        current={current}
        onSelect={select}
        onReplay={remount}
      />
      <StudyControls
        study={study}
        onChange={changeStudy}
      />
    </div>
  );

  return createPortal(tree, document.body);
}

function Picker({
  current,
  onSelect,
  onReplay
}: {
  current: number;
  onSelect: (index: number) => void;
  onReplay: () => void;
}) {
  const navRef = useRef<HTMLElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const [ready, setReady] = useState(false);

  const moveHighlight = useCallback(() => {
    const el = itemsRef.current[current];
    const highlight = highlightRef.current;
    if (!el || !highlight) return;
    highlight.style.width = `${el.offsetWidth}px`;
    highlight.style.transform = `translateX(${el.offsetLeft}px)`;
  }, [current]);

  useLayoutEffect(() => {
    moveHighlight();
  }, [moveHighlight]);

  useEffect(() => {
    const onResize = () => moveHighlight();
    window.addEventListener("resize", onResize);
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setReady(true));
    });
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(id);
    };
  }, [moveHighlight]);

  function onPickerKey(event: ReactKeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      onSelect((current + 1) % NAMES.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      onSelect((current - 1 + NAMES.length) % NAMES.length);
    }
  }

  return (
    <nav
      ref={navRef}
      className="proto-picker"
      data-position="top"
      data-ready={ready ? "" : undefined}
      aria-label="Prototype variants"
      onKeyDown={onPickerKey}
    >
      <span
        ref={highlightRef}
        className="proto-picker-highlight"
        aria-hidden="true"
      />
      {NAMES.map((name, index) => (
        <button
          key={name}
          type="button"
          className="proto-picker-item"
          data-active={index === current ? "" : undefined}
          aria-current={index === current ? "true" : undefined}
          ref={(node) => {
            itemsRef.current[index] = node;
          }}
          onClick={() => onSelect(index)}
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
