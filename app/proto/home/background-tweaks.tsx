"use client";

import { useState } from "react";
import type { StudyParams } from "util/wrapped-shader/params";
import { HOME_BG_SLIDERS, isHomeBgVariant } from "./background-defaults";
import {
  GROUND_COLOR_SLIDERS,
  groundColorCss,
  type GroundColor,
  type ProtoGroundVariantIndex
} from "./ground-color";
import "./params-panel.css";

const VARIANT_TITLES: Record<ProtoGroundVariantIndex, string> = {
  0: "Speck background",
  1: "Live background",
  2: "Wash background"
};

const GROUND_CONST_NAMES: Record<ProtoGroundVariantIndex, string> = {
  0: "SPECK_GROUND",
  1: "LIVE_GROUND",
  2: "WASH_GROUND"
};

type ColorKey = keyof GroundColor;
export type TweaksTarget = "background" | "widget";

type ColorSlice = {
  color: GroundColor;
  onColorChange: (key: ColorKey, value: number) => void;
  onColorPatch: (patch: Partial<GroundColor>) => void;
};

type ShaderSlice = {
  params: StudyParams | null;
  onShaderChange: (key: keyof StudyParams, value: number) => void;
  onShaderPatch: (patch: Partial<StudyParams>) => void;
};

type TweaksSlice = ColorSlice &
  ShaderSlice & {
    onReset: () => void;
  };

export function BackgroundTweaks({
  variant,
  background,
  widget
}: {
  variant: number;
  background: TweaksSlice;
  widget: TweaksSlice;
}) {
  const [copied, setCopied] = useState(false);
  const [target, setTarget] = useState<TweaksTarget>("background");
  const [locks, setLocks] = useState<Record<string, boolean>>({});

  if (variant < 0 || variant > 2 || !background.color) return null;

  const index = variant as ProtoGroundVariantIndex;
  const slice = target === "widget" ? widget : background;
  const color = slice.color;
  const params = slice.params;
  const title = target === "widget" ? "Player widget" : VARIANT_TITLES[index];
  const shaderTweaks = Boolean(params) && (target === "widget" || isHomeBgVariant(variant));
  const lockScope = target === "widget" ? "widget" : String(variant);
  const unlockedCount =
    GROUND_COLOR_SLIDERS.filter((slider) => !locks[lockId(lockScope, "color", slider.key)]).length +
    (shaderTweaks
      ? HOME_BG_SLIDERS.filter((slider) => !locks[lockId(lockScope, "shader", slider.key)]).length
      : 0);

  function toggleLock(scope: "color" | "shader", key: string) {
    const id = lockId(lockScope, scope, key);
    setLocks((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function randomize() {
    const colorPatch: Partial<GroundColor> = {};
    for (const slider of GROUND_COLOR_SLIDERS) {
      if (locks[lockId(lockScope, "color", slider.key)]) continue;
      colorPatch[slider.key] = randomStep(slider.min, slider.max, slider.step);
    }
    if (Object.keys(colorPatch).length) slice.onColorPatch(colorPatch);

    if (shaderTweaks && params) {
      const shaderPatch: Partial<StudyParams> = {};
      for (const slider of HOME_BG_SLIDERS) {
        if (locks[lockId(lockScope, "shader", slider.key)]) continue;
        shaderPatch[slider.key] = randomStep(slider.min, slider.max, slider.step);
      }
      if (Object.keys(shaderPatch).length) slice.onShaderPatch(shaderPatch);
    }
  }

  async function copyParams() {
    const text =
      target === "widget"
        ? formatWidgetCopy(color, params)
        : formatBackgroundCopy(index, color, params);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form
      className="proto-bg-panel"
      onSubmit={(event) => event.preventDefault()}
      aria-label={`${title} parameters`}
    >
      <div className="proto-bg-panel-head">
        <p className="proto-bg-panel-title">{title}</p>
        <div className="proto-bg-panel-tools">
          <button
            type="button"
            className="proto-bg-reset"
            onClick={randomize}
            disabled={unlockedCount === 0}
          >
            Randomize
          </button>
          <button type="button" className="proto-bg-reset" onClick={slice.onReset}>
            Reset
          </button>
        </div>
      </div>
      <div
        className="proto-bg-target"
        role="group"
        aria-label="Tweak target"
      >
        <button
          type="button"
          aria-pressed={target === "background"}
          onClick={() => setTarget("background")}
        >
          Background
        </button>
        <button
          type="button"
          aria-pressed={target === "widget"}
          onClick={() => setTarget("widget")}
        >
          Widget
        </button>
      </div>
      <p className="proto-bg-section-label">Color</p>
      {GROUND_COLOR_SLIDERS.map((slider) => {
        const id = `proto-bg-${target}-color-${variant}-${slider.key}`;
        const locked = Boolean(locks[lockId(lockScope, "color", slider.key)]);
        return (
          <SliderRow
            key={slider.key}
            id={id}
            label={slider.label}
            min={slider.min}
            max={slider.max}
            step={slider.step}
            value={color[slider.key]}
            locked={locked}
            onLock={() => toggleLock("color", slider.key)}
            onChange={(value) => slice.onColorChange(slider.key, value)}
          />
        );
      })}
      <p
        className="proto-bg-css-hint"
        title={
          target === "widget"
            ? "Applied as the widget shader base color"
            : "Applied as --home-bg on .wrap-page"
        }
      >
        {groundColorCss(color)}
      </p>
      {shaderTweaks && params ? (
        <>
          <p className="proto-bg-section-label">Shader</p>
          {HOME_BG_SLIDERS.map((slider) => {
            const id = `proto-bg-${target}-shader-${variant}-${slider.key}`;
            const locked = Boolean(locks[lockId(lockScope, "shader", slider.key)]);
            return (
              <SliderRow
                key={slider.key}
                id={id}
                label={slider.label}
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={params[slider.key]}
                locked={locked}
                onLock={() => toggleLock("shader", slider.key)}
                onChange={(value) => slice.onShaderChange(slider.key, value)}
              />
            );
          })}
        </>
      ) : null}
      <button type="button" className="proto-bg-copy" onClick={copyParams}>
        {copied ? "Copied" : "Copy params"}
      </button>
    </form>
  );
}

function SliderRow({
  id,
  label,
  min,
  max,
  step,
  value,
  locked,
  onLock,
  onChange
}: {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  locked: boolean;
  onLock: () => void;
  onChange: (value: number) => void;
}) {
  return (
    <div
      className="proto-bg-slider"
      data-locked={locked ? "" : undefined}
    >
      <div className="proto-bg-slider-row">
        <label htmlFor={id}>{label}</label>
        <span className="proto-bg-slider-meta">
          <span className="proto-bg-slider-value">{formatValue(value)}</span>
          <LockToggle
            label={label}
            pressed={locked}
            onToggle={onLock}
          />
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

function LockToggle({
  label,
  pressed,
  onToggle
}: {
  label: string;
  pressed: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className="proto-bg-lock"
      aria-pressed={pressed}
      aria-label={pressed ? `Unlock ${label}` : `Lock ${label}`}
      title={pressed ? "Unlock — include in randomize" : "Lock — keep this value"}
      onClick={onToggle}
    >
      <LockIcon locked={pressed} />
    </button>
  );
}

function LockIcon({ locked }: { locked: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="12"
      height="12"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="7.5" width="10" height="7" rx="1.5" />
      {locked ? (
        <path d="M5.25 7.5V5.25a2.75 2.75 0 0 1 5.5 0V7.5" />
      ) : (
        <path d="M5.25 7.5V5.25a2.75 2.75 0 0 1 5.25-1.15" />
      )}
    </svg>
  );
}

function lockId(scope: string, kind: "color" | "shader", key: string) {
  return `${scope}:${kind}:${key}`;
}

function randomStep(min: number, max: number, step: number) {
  const steps = Math.round((max - min) / step);
  const n = Math.floor(Math.random() * (steps + 1));
  const value = min + n * step;
  const text = String(step);
  const decimals = text.includes(".") ? text.split(".")[1].length : 0;
  return Number(value.toFixed(decimals));
}

function formatValue(value: number) {
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(3).replace(/0+$/, "").replace(/\.$/, "");
}

function formatGroundBlock(name: string, color: GroundColor) {
  return [
    `export const ${name} = {`,
    `  l: ${formatValue(color.l)},`,
    `  c: ${formatValue(color.c)},`,
    `  h: ${formatValue(color.h)},`,
    `};`,
    `// --home-bg: ${groundColorCss(color)}`
  ].join("\n");
}

function formatShaderBlock(constName: string, params: StudyParams) {
  const keys = HOME_BG_SLIDERS.map((slider) => slider.key);
  const lines = keys.map((key) => `  ${key}: ${formatValue(params[key])},`);
  return `const ${constName} = {\n  ...defaultStudyParams,\n${lines.join("\n")}\n};`;
}

function formatBackgroundCopy(
  index: ProtoGroundVariantIndex,
  color: GroundColor,
  params: StudyParams | null
) {
  const parts = [formatGroundBlock(GROUND_CONST_NAMES[index], color)];
  if (!isHomeBgVariant(index) || !params) return parts.join("\n\n");
  const constName = index === 1 ? "LIVE_BG_DEFAULTS" : "WASH_BG_DEFAULTS";
  parts.push(formatShaderBlock(constName, params));
  return parts.join("\n\n");
}

function formatWidgetCopy(color: GroundColor, params: StudyParams | null) {
  const parts = [formatGroundBlock("WIDGET_GROUND", color)];
  if (params) parts.push(formatShaderBlock("WIDGET_BG_DEFAULTS", params));
  return parts.join("\n\n");
}