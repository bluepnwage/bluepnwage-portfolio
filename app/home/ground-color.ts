import { BG_RGB } from "util/wrapped-shader/bg-rgb";
import type { StudyParams } from "util/wrapped-shader/params";

export type GroundColor = {
  l: number;
  c: number;
  h: number;
};

export const GROUND_COLOR_DEFAULTS: Record<0 | 1 | 2, GroundColor> = {
  0: { l: 0.13, c: 0.004, h: 85 },
  1: { l: 0.21, c: 0.004, h: 85 },
  2: { l: 0.015, c: 0.01, h: 239 }
};

export const WIDGET_GROUND_DEFAULT: GroundColor = {
  l: 0.1,
  c: 0.01,
  h: 239
};

export type ProtoGroundVariantIndex = keyof typeof GROUND_COLOR_DEFAULTS;

export const GROUND_COLOR_SLIDERS: {
  key: keyof GroundColor;
  label: string;
  min: number;
  max: number;
  step: number;
}[] = [
  { key: "l", label: "BG lightness", min: 0, max: 0.35, step: 0.005 },
  { key: "c", label: "BG chroma", min: 0, max: 0.04, step: 0.001 },
  { key: "h", label: "BG hue", min: 0, max: 360, step: 1 }
];

export function groundColorCss({ l, c, h }: GroundColor) {
  return `oklch(${l} ${c} ${h})`;
}

/** sRGB 0–1 for the wrapped shader `uBg` uniform (same encoding as `BG_RGB`). */
export function groundColorToShaderRgb({ l, c, h }: GroundColor): [number, number, number] {
  const hr = (h * Math.PI) / 180;
  const a = c * Math.cos(hr);
  const b = c * Math.sin(hr);

  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;

  const l3 = l_ ** 3;
  const m3 = m_ ** 3;
  const s3 = s_ ** 3;

  let r = 4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
  let g = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
  let bl = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3;

  const compand = (x: number) =>
    x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;

  return [
    Math.min(1, Math.max(0, compand(r))),
    Math.min(1, Math.max(0, compand(g))),
    Math.min(1, Math.max(0, compand(bl)))
  ];
}

export function shaderParamsWithGround(params: StudyParams, color: GroundColor): StudyParams {
  const [bgR, bgG, bgB] = groundColorToShaderRgb(color);
  return { ...params, bgR, bgG, bgB };
}

export function defaultShaderBg(): Pick<StudyParams, "bgR" | "bgG" | "bgB"> {
  return { bgR: BG_RGB[0], bgG: BG_RGB[1], bgB: BG_RGB[2] };
}