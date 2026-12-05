import { defaultStudyParams, PARAM_SLIDERS, type StudyParams } from "util/wrapped-shader/params";

export const LIVE_BG_DEFAULTS: StudyParams = {
  ...defaultStudyParams,
  intensity: 0,
  grain: 0.09,
  grainSize: 1.4
};

export const WASH_BG_DEFAULTS: StudyParams = {
  ...defaultStudyParams,
  grain: 0.02,
  grainSize: 0.7,
  speed: 1.17,
  warp: 0.79,
  scale: 0.67,
  density: 1.62,
  thickness: 1.36,
  split: 1.82,
  intensity: 1.01,
  grainAnimate: 0
};

export const HOME_BG_DEFAULTS: Record<1 | 2, StudyParams> = {
  1: LIVE_BG_DEFAULTS,
  2: WASH_BG_DEFAULTS
};

export const WIDGET_BG_DEFAULTS: StudyParams = {
  ...defaultStudyParams,
  grain: 0.135,
  grainSize: 1,
  speed: 1.17,
  warp: 1.63,
  scale: 1.01,
  density: 0.53,
  thickness: 1.9,
  split: 1.75,
  intensity: 0.5,
  grainAnimate: 1
};

export type HomeBgVariantIndex = keyof typeof HOME_BG_DEFAULTS;

export function isHomeBgVariant(index: number): index is HomeBgVariantIndex {
  return index === 1 || index === 2;
}

export const HOME_BG_SLIDERS: {
  key: keyof StudyParams;
  label: string;
  min: number;
  max: number;
  step: number;
}[] = [
  ...PARAM_SLIDERS.map((slider) =>
    slider.key === "intensity" ? { ...slider, min: 0 } : slider
  ),
  { key: "grainAnimate", label: "Grain animate", min: 0, max: 1, step: 1 }
];