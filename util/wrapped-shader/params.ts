export type StudyParams = {
  /** Wrapped shader base (sRGB 0–1), same encoding as `BG_RGB` */
  bgR: number;
  bgG: number;
  bgB: number;
  grain: number;
  grainSize: number;
  /** 1 = grain steps with uFrame; 0 = fixed grain pattern */
  grainAnimate: number;
  speed: number;
  warp: number;
  scale: number;
  density: number;
  thickness: number;
  split: number;
  intensity: number;
};

import { BG_RGB } from "./bg-rgb";

export const defaultStudyParams: StudyParams = {
  bgR: BG_RGB[0],
  bgG: BG_RGB[1],
  bgB: BG_RGB[2],
  grain: 0.065,
  grainSize: 1.4,
  grainAnimate: 1,
  speed: 0.22,
  warp: 1,
  scale: 1,
  density: 1,
  thickness: 1,
  split: 1,
  intensity: 1
};

export const PARAM_SLIDERS: {
  key: keyof StudyParams;
  label: string;
  min: number;
  max: number;
  step: number;
}[] = [
  { key: "grain", label: "Grain", min: 0, max: 0.28, step: 0.005 },
  { key: "grainSize", label: "Grain size", min: 0.5, max: 3.5, step: 0.1 },
  { key: "speed", label: "Speed", min: 0, max: 1.2, step: 0.01 },
  { key: "warp", label: "Warp", min: 0, max: 2.5, step: 0.01 },
  { key: "scale", label: "Scale", min: 0.4, max: 2.2, step: 0.01 },
  { key: "density", label: "Density", min: 0.25, max: 2.5, step: 0.01 },
  { key: "thickness", label: "Thickness", min: 0.25, max: 2.5, step: 0.01 },
  { key: "split", label: "Split", min: 0, max: 2.5, step: 0.01 },
  { key: "intensity", label: "Intensity", min: 0.35, max: 2, step: 0.01 }
];
