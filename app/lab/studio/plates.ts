export type Slot = {
  top: number;
  left: number;
  width: number;
  height: number;
};

export type Plate = {
  n: number;
  slug: string;
  name: string;
  from: string;
  four: string;
  playing: string;
  fourSlot: Slot;
  playSlot: Slot;
  mode?: "radio";
};

export const PLATES: Plate[] = [
  {
    n: 9,
    slug: "studio-09-compact",
    name: "Compact",
    from: "Night project studio, one desk.",
    four: "Large desk monitor",
    playing: "Laptop to the right",
    fourSlot: { top: 30.2, left: 40.6, width: 18.6, height: 14.4 },
    playSlot: { top: 54.0, left: 65.6, width: 11.8, height: 5.6 }
  },
  {
    n: 10,
    slug: "studio-10-afterhours",
    name: "After hours",
    from: "Wide control room, most of the lights off.",
    four: "Center widescreen",
    playing: "Monitor to the left",
    fourSlot: { top: 32.4, left: 42.2, width: 15.6, height: 11.4 },
    playSlot: { top: 40.2, left: 31.4, width: 7.2, height: 6.6 }
  },
  {
    n: 11,
    slug: "studio-11-cove",
    name: "Cove",
    from: "Same wide desk as after hours. Perimeter cans and cove, no center spotlight.",
    four: "Center widescreen",
    playing: "Monitor to the left",
    fourSlot: { top: 33.2, left: 42.4, width: 15.2, height: 11.2 },
    playSlot: { top: 40.6, left: 30.4, width: 7.6, height: 6.8 }
  },
  {
    n: 12,
    slug: "studio-12-wash-deadon",
    name: "Wash",
    from: "Compact desk, laptop screen facing the camera.",
    four: "Large desk monitor",
    playing: "Laptop to the right",
    fourSlot: { top: 30.4, left: 36.5, width: 27.2, height: 28.2 },
    playSlot: { top: 50.1, left: 65.2, width: 17.3, height: 18.8 }
  },
  {
    n: 13,
    slug: "studio-13-hybrid",
    name: "Hybrid",
    from: "Mid-size room: console plus a desk. Cove, wall wash, window.",
    four: "Center desk monitor",
    playing: "Smaller monitor to the left",
    fourSlot: { top: 34.4, left: 43.4, width: 17.2, height: 11.0 },
    playSlot: { top: 40.4, left: 34.6, width: 7.0, height: 6.4 }
  },
  {
    n: 14,
    slug: "studio-14-stack-tilt",
    name: "Stack",
    from: "Same compact desk as Wash. Top monitor tilted forward.",
    four: "Bottom monitor",
    playing: "Top monitor",
    fourSlot: { top: 41.3, left: 38.5, width: 22.7, height: 23.6 },
    playSlot: { top: 15.0, left: 38.9, width: 22.8, height: 21.8 }
  },
  {
    n: 15,
    slug: "studio-15-solo-lcd",
    name: "Deck",
    from: "Close on one radio. 404.fm and what’s playing on the LCD.",
    four: "The radio LCD",
    playing: "Same screen",
    mode: "radio",
    fourSlot: { top: 33.6, left: 33.2, width: 30.6, height: 28.3 },
    playSlot: { top: 33.6, left: 33.2, width: 30.6, height: 28.3 }
  },
  {
    n: 16,
    slug: "studio-16-booth",
    name: "Booth",
    from: "On-air booth. Radios instead of monitors.",
    four: "Left radio",
    playing: "Right radio",
    fourSlot: { top: 57.2, left: 18.4, width: 6.6, height: 5.2 },
    playSlot: { top: 57.0, left: 73.4, width: 6.4, height: 5.2 }
  },
  {
    n: 17,
    slug: "studio-17-console",
    name: "Console",
    from: "Wide control room. Radios on the desk.",
    four: "Left radio",
    playing: "Right radio",
    fourSlot: { top: 48.6, left: 29.5, width: 6.4, height: 6.0 },
    playSlot: { top: 48.6, left: 61.5, width: 6.4, height: 6.0 }
  }
];

export const DECK = PLATES.find((plate) => plate.n === 15)!;
