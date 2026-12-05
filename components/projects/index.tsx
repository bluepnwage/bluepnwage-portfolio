import Image, { StaticImageData } from "next/image";
import comSaintMartin from "public/com-saint-martin.png";
import mySaintMartinFlag from "public/mysaintmartinflag.png";
import sxmPoi from "public/sxm-pois.png";
import yalography from "public/yalography.png";
import { createStack } from "util/techStack";

const projects = [
  {
    title: "My Saint-Martin Flag",
    stack: createStack("next", "tailwindcss", "TypeScript"),
    img: mySaintMartinFlag,
    href: "https://www.mysaintmartinflag.com/en",
    description:
      "Site for the Collectivité's new flag. It took public design submissions and ran the citizen vote that came before adoption."
  },
  {
    title: "Collectivité of Saint-Martin",
    stack: createStack("next", "TypeScript", "tailwindcss"),
    img: comSaintMartin,
    href: "https://www.com-saint-martin.fr/en",
    description:
      "Official site for the Collectivité of Saint-Martin. People use it to find services, start administrative procedures, read alerts, and follow local news."
  },
  {
    title: "SXM POI",
    stack: createStack("next", "postgres", "css"),
    img: sxmPoi,
    description:
      "This was my first major project after learning React and Next.js. It features an interactive map showcasing various points of interest around the island."
  },
  {
    title: "Yalography",
    stack: createStack("next", "supabase", "tailwindcss"),
    img: yalography,
    description:
      "Photography portfolio for Yasmino. Galleries on the front, a dashboard behind it where they manage client bookings."
  }
];

export function Projects() {
  return (
    <section className="mb-36">
      <h1 className="text-4xl font-bold mb-16">Projects</h1>
      <ul className="grid grid-cols-1 gap-28">
        {projects.map((project) => {
          return (
            <Project
              key={project.title}
              {...project}
            />
          );
        })}
      </ul>
    </section>
  );
}

type PropTypes = {
  title: string;
  description: string;
  stack: string[];
  img: StaticImageData;
  href?: string;
};

function Project({ description, title, stack, img, href }: PropTypes) {
  return (
    <li className="flex flex-col md:flex-row gap-8">
      <figure className="aspect-video rounded overflow-hidden md:w-2/4">
        <Image
          src={img}
          className="w-full h-full object-cover"
          alt=""
        />
      </figure>
      <div className="basis-1/2 flex justify-between flex-col p-2">
        <div>
          <p className="font-semibold text-2xl mb-4 text-gray-50">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                {title}
              </a>
            ) : (
              title
            )}
          </p>
          <p className="text-gray-200 leading-relaxed">{description}</p>
        </div>
        <div className="flex gap-6">
          {stack.map((tech) => {
            return (
              <div
                key={tech}
                className="bg-neutral-700 rounded-md px-4 py-1 w-fit text-sm text-gray-300 font-medium"
              >
                {tech}
              </div>
            );
          })}
        </div>
      </div>
    </li>
  );
}
