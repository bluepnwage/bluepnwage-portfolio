export const FRINGE_STUDY = 25;

/** Lab studies used on Deck project cards (order matches project index). */
export const PROJECT_CARD_STUDIES = [
  { n: 14, name: "Split" },
  { n: 41, name: "Sash" },
  { n: 25, name: "Fringe" },
  { n: 42, name: "Pillars" }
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
  href?: string;
}[] = [
  {
    title: "My Saint-Martin Flag",
    stack: ["Next.Js", "TailwindCSS", "TypeScript"],
    href: "https://www.mysaintmartinflag.com/en",
    description:
      "Site for the Collectivité's new flag. It took public design submissions and ran the citizen vote that came before adoption."
  },
  {
    title: "Collectivité of Saint-Martin",
    stack: ["Next.Js", "TypeScript", "TailwindCSS"],
    href: "https://www.com-saint-martin.fr/en",
    description:
      "Official site for the Collectivité of Saint-Martin. People use it to find services, start administrative procedures, read alerts, and follow local news."
  },
  {
    title: "SXM POI",
    stack: ["Next.Js", "PostgreSQL", "CSS"],
    description:
      "This was my first major project after learning React and Next.js. It features an interactive map showcasing various points of interest around the island."
  },
  {
    title: "Yalography",
    stack: ["Next.Js", "Supabase", "TailwindCSS"],
    description:
      "Photography portfolio for Yasmino. Galleries on the front, a dashboard behind it where they manage client bookings."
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
