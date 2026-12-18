import { defaultStudyParams, type StudyParams } from "util/wrapped-shader/params";

export type { StudyParams };

export const MISSING_PATH =
  "/recipes/use-measure/unpublished-notes-from-the-collectivite-flag-vote-archive";

export type Place = {
  href: string;
  label: string;
  blurb: string;
  study: number;
  name: string;
  internal: boolean;
};

export const PLACES: Place[] = [
  {
    href: "/",
    label: "Home",
    blurb: "The deck, the bio, what’s playing.",
    study: 1,
    name: "Curtain",
    internal: true
  },
  {
    href: "/lab",
    label: "Lab",
    blurb: "Wrapped studies and studio plates.",
    study: 25,
    name: "Fringe",
    internal: true
  },
  {
    href: "/lab/studio",
    label: "Studio plates",
    blurb: "Rooms for a 404 screen and a now-playing screen.",
    study: 6,
    name: "Snake",
    internal: true
  },
  {
    href: "/lab/wrapped",
    label: "Wrapped studies",
    blurb: "Thirteen liquid studies with sliders.",
    study: 25,
    name: "Fringe",
    internal: true
  },
  {
    href: "/recipes",
    label: "Recipes",
    blurb: "Small hooks and demos.",
    study: 4,
    name: "Rain",
    internal: true
  },
  {
    href: "/recipes/use-measure",
    label: "useMeasure",
    blurb: "Measure element size and track position.",
    study: 45,
    name: "Drift",
    internal: true
  },
  {
    href: "https://www.mysaintmartinflag.com/en",
    label: "My Saint-Martin Flag",
    blurb: "Site for the Collectivité’s new flag. Submissions, then the citizen vote.",
    study: 14,
    name: "Split",
    internal: false
  },
  {
    href: "https://www.com-saint-martin.fr/en",
    label: "Collectivité of Saint-Martin",
    blurb: "Services, procedures, alerts, and local news.",
    study: 41,
    name: "Sash",
    internal: false
  },
  {
    href: "https://github.com/bluepnwage",
    label: "Github",
    blurb: "bluepnwage",
    study: 44,
    name: "Loop",
    internal: false
  }
];

export const WASH: StudyParams = {
  ...defaultStudyParams,
  grain: 0.045,
  grainSize: 1.1,
  speed: 0.28,
  warp: 1,
  scale: 1.12,
  density: 1,
  thickness: 0.9,
  split: 1.2,
  intensity: 1.12,
  grainAnimate: 1
};

export function warpFromPointer(nx: number, ny: number, base: StudyParams = WASH): StudyParams {
  const x = Math.min(1, Math.max(0, nx));
  const y = Math.min(1, Math.max(0, ny));
  return {
    ...base,
    warp: 0.35 + x * 1.7,
    split: 0.25 + y * 1.85,
    density: 0.7 + Math.abs(x - 0.5) * 1.6
  };
}
