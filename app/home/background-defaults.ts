import { defaultStudyParams, type StudyParams } from "util/wrapped-shader/params";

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