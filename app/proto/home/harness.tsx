"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent
} from "react";
import { createPortal } from "react-dom";
import type { StudyParams } from "util/wrapped-shader/params";
import { BackgroundTweaks } from "./background-tweaks";
import { HOME_BG_DEFAULTS, WIDGET_BG_DEFAULTS, isHomeBgVariant } from "./background-defaults";
import {
  GROUND_COLOR_DEFAULTS,
  WIDGET_GROUND_DEFAULT,
  shaderParamsWithGround,
  type GroundColor,
  type ProtoGroundVariantIndex
} from "./ground-color";
import { Live } from "./live";
import { Speck } from "./speck";
import { Wash } from "./wash";
import "./picker.css";
import "./home.css";

const NAMES = ["Speck", "Live", "Wash"] as const;

export function Harness({ displayClass }: { displayClass: string }) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [current, setCurrent] = useState(0);
  const [replay, setReplay] = useState(0);
  const [bgParams, setBgParams] = useState(HOME_BG_DEFAULTS);
  const [groundColors, setGroundColors] = useState(GROUND_COLOR_DEFAULTS);
  const [widgetParams, setWidgetParams] = useState(WIDGET_BG_DEFAULTS);
  const [widgetColor, setWidgetColor] = useState(WIDGET_GROUND_DEFAULT);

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

  const setGroundColorField = useCallback((key: keyof GroundColor, value: number) => {
    setGroundColors((prev) => ({
      ...prev,
      [current]: { ...prev[current as ProtoGroundVariantIndex], [key]: value }
    }));
  }, [current]);

  const setBgParam = useCallback((key: keyof StudyParams, value: number) => {
    setBgParams((prev) => {
      if (!isHomeBgVariant(current)) return prev;
      return {
        ...prev,
        [current]: { ...prev[current], [key]: value }
      };
    });
  }, [current]);

  const patchGroundColor = useCallback((patch: Partial<GroundColor>) => {
    setGroundColors((prev) => ({
      ...prev,
      [current]: { ...prev[current as ProtoGroundVariantIndex], ...patch }
    }));
  }, [current]);

  const patchBgParams = useCallback((patch: Partial<StudyParams>) => {
    setBgParams((prev) => {
      if (!isHomeBgVariant(current)) return prev;
      return {
        ...prev,
        [current]: { ...prev[current], ...patch }
      };
    });
  }, [current]);

  const resetBgParams = useCallback(() => {
    if (current < 0 || current > 2) return;
    const index = current as ProtoGroundVariantIndex;
    setGroundColors((prev) => ({
      ...prev,
      [index]: { ...GROUND_COLOR_DEFAULTS[index] }
    }));
    if (isHomeBgVariant(current)) {
      setBgParams((prev) => ({
        ...prev,
        [current]: { ...HOME_BG_DEFAULTS[current] }
      }));
    }
  }, [current]);

  const setWidgetColorField = useCallback((key: keyof GroundColor, value: number) => {
    setWidgetColor((prev) => ({ ...prev, [key]: value }));
  }, []);

  const setWidgetParam = useCallback((key: keyof StudyParams, value: number) => {
    setWidgetParams((prev) => ({ ...prev, [key]: value }));
  }, []);

  const patchWidgetColor = useCallback((patch: Partial<GroundColor>) => {
    setWidgetColor((prev) => ({ ...prev, ...patch }));
  }, []);

  const patchWidgetParams = useCallback((patch: Partial<StudyParams>) => {
    setWidgetParams((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetWidgetParams = useCallback(() => {
    setWidgetColor({ ...WIDGET_GROUND_DEFAULT });
    setWidgetParams({ ...WIDGET_BG_DEFAULTS });
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const fromUrl = parseInt(new URLSearchParams(window.location.search).get("v") || "1", 10);
    const index = Number.isFinite(fromUrl) ? Math.min(NAMES.length, Math.max(1, fromUrl)) - 1 : 0;
    setCurrent(index);
  }, [mounted]);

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
    <div className="proto-home">
      <h1 className="sr-only">Prototype: homepage player</h1>
      <div key={`${current}-${replay}`}>
        {renderVariant(
          current,
          displayClass,
          bgParams,
          groundColors,
          shaderParamsWithGround(widgetParams, widgetColor)
        )}
      </div>
      <Picker
        current={current}
        onSelect={select}
        onReplay={remount}
      />
      <BackgroundTweaks
        variant={current}
        background={{
          color: groundColors[current as ProtoGroundVariantIndex],
          params: isHomeBgVariant(current) ? bgParams[current] : null,
          onColorChange: setGroundColorField,
          onShaderChange: setBgParam,
          onColorPatch: patchGroundColor,
          onShaderPatch: patchBgParams,
          onReset: resetBgParams
        }}
        widget={{
          color: widgetColor,
          params: widgetParams,
          onColorChange: setWidgetColorField,
          onShaderChange: setWidgetParam,
          onColorPatch: patchWidgetColor,
          onShaderPatch: patchWidgetParams,
          onReset: resetWidgetParams
        }}
      />
    </div>
  );

  return createPortal(tree, document.body);
}

function renderVariant(
  index: number,
  displayClass: string,
  bgParams: typeof HOME_BG_DEFAULTS,
  groundColors: typeof GROUND_COLOR_DEFAULTS,
  widgetParams: StudyParams
) {
  switch (index) {
    case 1:
      return (
        <Live
          displayClass={displayClass}
          groundColor={groundColors[1]}
          params={shaderParamsWithGround(bgParams[1], groundColors[1])}
          widgetParams={widgetParams}
        />
      );
    case 2:
      return (
        <Wash
          displayClass={displayClass}
          groundColor={groundColors[2]}
          params={shaderParamsWithGround(bgParams[2], groundColors[2])}
          widgetParams={widgetParams}
        />
      );
    default:
      return (
        <Speck
          displayClass={displayClass}
          groundColor={groundColors[0]}
          widgetParams={widgetParams}
        />
      );
  }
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
