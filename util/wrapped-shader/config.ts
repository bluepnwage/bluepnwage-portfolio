export const MODES = ["swirl", "ripples"] as const;
export type WrappedMode = (typeof MODES)[number];

export const PLACEMENTS = ["edges", "fullbleed", "behind"] as const;
export type Placement = (typeof PLACEMENTS)[number];

export const PALETTE_NAMES = ["thermal", "violetLime", "coralOlive", "custom"] as const;
export type PaletteName = (typeof PALETTE_NAMES)[number];

export type Ramp = [string, string, string, string, string];

export const BG = "#1c1b1a";

export const PALETTES: Record<Exclude<PaletteName, "custom">, Ramp> = {
  thermal: ["#ff7b6e", "#3cba55", "#2f62ff", "#59c8ff", "#d9fff4"],
  violetLime: ["#b7b3ff", "#5b6bff", "#3aa0ff", "#7dcf6a", "#e8ffb0"],
  coralOlive: ["#ff8d7a", "#e06a5a", "#8aaa4a", "#c6d96a", "#f3ffd4"]
};

export const RANGES = {
  frequency: { min: 1.5, max: 16, step: 0.01, default: 4 },
  softness: { min: 0.05, max: 0.95, step: 0.01, default: 0.58 },
  warp: { min: 0, max: 0.55, step: 0.01, default: 0.16 },
  scale: { min: 0.35, max: 2.4, step: 0.01, default: 1 },
  rotation: { min: -180, max: 180, step: 1, default: 0 },
  anchorX: { min: -0.35, max: 1.35, step: 0.01, default: 0.62 },
  anchorY: { min: -0.35, max: 1.35, step: 0.01, default: -0.06 },
  centerRadius: { min: 0, max: 0.5, step: 0.01, default: 0.22 },
  driftSpeed: { min: 0, max: 1.2, step: 0.01, default: 0.22 },
  cursorReactivity: { min: 0, max: 1, step: 0.01, default: 0.4 },
  scrollReactivity: { min: 0, max: 1, step: 0.01, default: 0.35 },
  grain: { min: 0, max: 0.28, step: 0.005, default: 0.11 },
  grainSize: { min: 1, max: 3.5, step: 0.1, default: 1.5 },
  intensity: { min: 0.35, max: 2, step: 0.01, default: 1 },
  accentStop: { min: 0, max: 4, step: 1, default: 0 }
} as const;

export type WrappedConfig = {
  seed: number;
  mode: WrappedMode;
  palette: PaletteName;
  colors: Ramp;
  frequency: number;
  softness: number;
  warp: number;
  scale: number;
  rotation: number;
  anchorX: number;
  anchorY: number;
  mirror: boolean;
  placement: Placement;
  centerRadius: number;
  driftSpeed: number;
  cursorReactivity: number;
  scrollReactivity: number;
  grain: number;
  grainSize: number;
  intensity: number;
  showText: boolean;
  headline: string;
  body: string;
  accentStop: number;
};

export const defaultWrappedConfig: WrappedConfig = {
  seed: 20261205,
  mode: "swirl",
  palette: "thermal",
  colors: [...PALETTES.thermal],
  frequency: RANGES.frequency.default,
  softness: RANGES.softness.default,
  warp: RANGES.warp.default,
  scale: RANGES.scale.default,
  rotation: RANGES.rotation.default,
  anchorX: RANGES.anchorX.default,
  anchorY: RANGES.anchorY.default,
  mirror: false,
  placement: "edges",
  centerRadius: RANGES.centerRadius.default,
  driftSpeed: RANGES.driftSpeed.default,
  cursorReactivity: RANGES.cursorReactivity.default,
  scrollReactivity: RANGES.scrollReactivity.default,
  grain: RANGES.grain.default,
  grainSize: RANGES.grainSize.default,
  intensity: RANGES.intensity.default,
  showText: true,
  headline: "Buckle up",
  body: "The center stays dark so this stays readable.",
  accentStop: RANGES.accentStop.default
};

export type Variation = {
  phase: number;
  warpOffset: [number, number];
  anchorJitter: [number, number];
};

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function deriveVariation(seed: number): Variation {
  const rand = mulberry32(seed);
  return {
    phase: rand(),
    warpOffset: [rand() * 8, rand() * 8],
    anchorJitter: [(rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12]
  };
}

export function randomSeed() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  const value = buf[0] % 1_000_000_000;
  return value === 0 ? 1 : value;
}

export function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function normalizeHex(value: string): string | null {
  const trimmed = value.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toLowerCase();
  const match = trimmed.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (!match) return null;
  const channel = (channelValue: string) =>
    Math.max(0, Math.min(255, Math.round(Number(channelValue))))
      .toString(16)
      .padStart(2, "0");
  return `#${channel(match[1])}${channel(match[2])}${channel(match[3])}`;
}

function num(value: unknown, min: number, max: number, fallback: number) {
  if (typeof value !== "number" || Number.isNaN(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function sanitizeConfig(input: unknown): WrappedConfig | null {
  if (!isRecord(input)) return null;
  if (!MODES.includes(input.mode as WrappedMode)) return null;
  if (!PLACEMENTS.includes(input.placement as Placement)) return null;
  if (!PALETTE_NAMES.includes(input.palette as PaletteName)) return null;
  if (!Array.isArray(input.colors) || input.colors.length !== 5) return null;

  const colors = input.colors.map((color) => (typeof color === "string" ? normalizeHex(color) : null));
  if (colors.some((color) => color === null)) return null;

  const headline = typeof input.headline === "string" ? input.headline.slice(0, 80) : defaultWrappedConfig.headline;
  const body = typeof input.body === "string" ? input.body.slice(0, 140) : defaultWrappedConfig.body;

  return {
    seed: Math.round(num(input.seed, 1, 999_999_999, defaultWrappedConfig.seed)),
    mode: input.mode as WrappedMode,
    palette: input.palette as PaletteName,
    colors: colors as Ramp,
    frequency: num(input.frequency, RANGES.frequency.min, RANGES.frequency.max, RANGES.frequency.default),
    softness: num(input.softness, RANGES.softness.min, RANGES.softness.max, RANGES.softness.default),
    warp: num(input.warp, RANGES.warp.min, RANGES.warp.max, RANGES.warp.default),
    scale: num(input.scale, RANGES.scale.min, RANGES.scale.max, RANGES.scale.default),
    rotation: num(input.rotation, RANGES.rotation.min, RANGES.rotation.max, RANGES.rotation.default),
    anchorX: num(input.anchorX, RANGES.anchorX.min, RANGES.anchorX.max, RANGES.anchorX.default),
    anchorY: num(input.anchorY, RANGES.anchorY.min, RANGES.anchorY.max, RANGES.anchorY.default),
    mirror: input.mirror === true,
    placement: input.placement as Placement,
    centerRadius: num(input.centerRadius, RANGES.centerRadius.min, RANGES.centerRadius.max, RANGES.centerRadius.default),
    driftSpeed: num(input.driftSpeed, RANGES.driftSpeed.min, RANGES.driftSpeed.max, RANGES.driftSpeed.default),
    cursorReactivity: num(
      input.cursorReactivity,
      RANGES.cursorReactivity.min,
      RANGES.cursorReactivity.max,
      RANGES.cursorReactivity.default
    ),
    scrollReactivity: num(
      input.scrollReactivity,
      RANGES.scrollReactivity.min,
      RANGES.scrollReactivity.max,
      RANGES.scrollReactivity.default
    ),
    grain: num(input.grain, RANGES.grain.min, RANGES.grain.max, RANGES.grain.default),
    grainSize: num(input.grainSize, RANGES.grainSize.min, RANGES.grainSize.max, RANGES.grainSize.default),
    intensity: num(input.intensity, RANGES.intensity.min, RANGES.intensity.max, RANGES.intensity.default),
    showText: input.showText !== false,
    headline,
    body,
    accentStop: Math.round(num(input.accentStop, RANGES.accentStop.min, RANGES.accentStop.max, RANGES.accentStop.default))
  };
}
