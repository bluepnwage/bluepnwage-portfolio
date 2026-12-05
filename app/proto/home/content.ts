import type { StaticImageData } from "next/image";
import sxmQuiz from "public/sxm-quiz.png";
import sxmAirport from "public/sxm-airport.png";
import sxmPoi from "public/sxm-pois.png";

export const FRINGE_STUDY = 25;

/** Lab studies used on Deck project cards (order matches project index). */
export const PROJECT_CARD_STUDIES = [
  { n: 14, name: "Split" },
  { n: 41, name: "Sash" },
  { n: 25, name: "Fringe" }
] as const;

export function projectCardStudy(index: number) {
  return PROJECT_CARD_STUDIES[Math.min(PROJECT_CARD_STUDIES.length - 1, Math.max(0, index))];
}

export const PROJECTS_HEADING = "Projects";

export const BIO = {
  name: "Agis Carty",
  place: "Saint-Martin",
  placeHref: "https://en.wikipedia.org/wiki/Collectivity_of_Saint_Martin",
  body: "I'm a frontend developer based in Saint-Martin. Currently, I work for the Collectivity of Saint-Martin, where I'm focused on developing their new website. I'm passionate about creating rich, accessible user interfaces and enjoy building side projects that showcase the beauty and culture of Saint Martin."
};

export const PROJECTS: {
  title: string;
  description: string;
  stack: string[];
  img: StaticImageData;
}[] = [
  {
    title: "SXM Quiz",
    stack: ["Next.Js", "Supabase", "TailwindCSS"],
    img: sxmQuiz,
    description:
      "A quiz-based website that educates users about the culture of Saint Martin, tests their knowledge about the island, and allows the community to share their insights by writing and uploading articles."
  },
  {
    title: "SXM Airport",
    stack: ["Next.Js", "Firebase", "CSS"],
    img: sxmAirport,
    description:
      "A project that displays arrivals and departures for Princess Juliana Airport, featuring an interactive map for live flight tracking."
  },
  {
    title: "SXM POI",
    stack: ["Next.Js", "PostgreSQL", "CSS"],
    img: sxmPoi,
    description:
      "This was my first major project after learning React and Next.js. It features an interactive map showcasing various points of interest around the island."
  }
];

export const CONTACTS = [
  {
    label: "Github",
    value: "bluepnwage",
    href: "https://github.com/bluepnwage"
  },
  {
    label: "Email",
    value: "a.carty2555@gmail.com",
    href: "mailto:a.carty2555@gmail.com"
  }
];
