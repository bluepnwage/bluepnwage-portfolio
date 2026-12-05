export const STUDIES = [
  { n: 1, name: "Curtain" },
  { n: 3, name: "Arm" },
  { n: 4, name: "Rain" },
  { n: 6, name: "Snake" },
  { n: 14, name: "Split" },
  { n: 25, name: "Fringe" },
  { n: 33, name: "Split arm" },
  { n: 38, name: "Split rain" },
  { n: 41, name: "Sash" },
  { n: 42, name: "Pillars" },
  { n: 43, name: "Braid" },
  { n: 44, name: "Loop" },
  { n: 45, name: "Drift" }
] as const;

export const DEFAULT_STUDY = 25;

export function studyIndex(n: number) {
  const index = STUDIES.findIndex((study) => study.n === n);
  return index === -1 ? STUDIES.findIndex((study) => study.n === DEFAULT_STUDY) : index;
}

export function studyAt(index: number) {
  return STUDIES[Math.min(STUDIES.length - 1, Math.max(0, index))];
}

export function parseStudyParam(value: string | null) {
  const n = parseInt(value || "", 10);
  if (!Number.isFinite(n)) return DEFAULT_STUDY;
  return STUDIES.some((study) => study.n === n) ? n : DEFAULT_STUDY;
}
