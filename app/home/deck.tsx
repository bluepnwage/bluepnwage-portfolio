"use client";

import type { SpotifyData } from "interfaces";
import type { StudyParams } from "util/wrapped-shader/params";
import { ClockProvider, ExplicitBadge, ProgressBar, SpotifyLogo } from "./spotify-player";
import { SPOTIFY_MOCK_NOW_PLAYING } from "util/spotify-mock";
import { PROJECTS, PROJECTS_HEADING, projectCardStudy } from "./content";
import { FringeTile } from "./fringe-field";

const PROJECTS_HEADING_ID = "wrap-projects-heading";

const TWIN_SLOTS = [
  { projectIndex: 0, area: "featured", featured: true },
  { projectIndex: 1, area: "s1" },
  { projectIndex: 2, area: "s2" },
  { projectIndex: 3, area: "s3" }
] as const;

export function DeckCards({
  heading = PROJECTS_HEADING,
  count
}: {
  heading?: string;
  count?: string;
}) {
  return (
    <section
      className="wrap-projects"
      aria-labelledby={PROJECTS_HEADING_ID}
    >
      <h2
        id={PROJECTS_HEADING_ID}
        className="wrap-section-title"
      >
        {heading}
        {count ? <span className="wrap-section-count">{count}</span> : null}
      </h2>
      <ul className="wrap-deck bento-grid bento-grid--twin">
        {TWIN_SLOTS.map((slot) => (
          <DeckProjectCard
            key={slot.area}
            project={PROJECTS[slot.projectIndex]}
            index={slot.projectIndex}
            area={slot.area}
            featured={slot.area === "featured"}
          />
        ))}
      </ul>
    </section>
  );
}

function DeckProjectCard({
  project,
  index,
  area,
  featured = false
}: {
  project: (typeof PROJECTS)[number];
  index: number;
  area: string;
  featured?: boolean;
}) {
  const study = projectCardStudy(index).n;

  return (
    <li
      className={`bento-slot bento-slot-${area}${featured ? " bento-slot-featured" : ""}`}
    >
      <article className="wrap-card bento-card">
        <FringeTile
          className="wrap-card-liquid"
          study={study}
        />
        <div className="wrap-card-body bento-card-body">
          <p className="proto-kicker">{String(index + 1).padStart(2, "0")}</p>
          <h3 className={featured ? "proto-title bento-card-title" : "proto-title"}>
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          <p className="proto-artist">{project.description}</p>
        </div>
      </article>
    </li>
  );
}

export function BillboardPlayer({
  params,
  data = SPOTIFY_MOCK_NOW_PLAYING
}: {
  params?: StudyParams;
  data?: SpotifyData;
}) {
  return (
    <ClockProvider
      key={`${data.title}-${data.durationMs}`}
      startMs={data.progressMs}
      durationMs={data.durationMs}
    >
      <article
        className="wrap-card wrap-billboard"
        aria-label="Currently playing"
      >
        <FringeTile
          className="wrap-card-liquid"
          params={params}
        />
        <span
          className="wrap-billboard-lamps"
          aria-hidden="true"
        >
          <span className="wrap-billboard-lamp wrap-billboard-lamp-l" />
          <span className="wrap-billboard-lamp wrap-billboard-lamp-r" />
        </span>
        <div className="wrap-card-body wrap-billboard-body">
          <div className="wrap-billboard-led">
            <a
              className="wrap-vinyl-hit"
              href={data.albumUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="sr-only">{data.album} cover</span>
              <span
                className="wrap-vinyl"
                aria-hidden="true"
              >
                <span className="wrap-vinyl-disc">
                  <img
                    src={data.albumImageUrl}
                    alt=""
                    width={30}
                    height={30}
                    decoding="async"
                    className="wrap-vinyl-label"
                  />
                </span>
              </span>
            </a>
            <div className="wrap-billboard-copy">
              <p className="proto-kicker wrap-now-playing-kicker">
                <span className="wrap-now-kicker">
                  <SpotifyLogo />
                  Currently playing
                </span>
              </p>
              <p
                className="wrap-billboard-title"
                title={data.title}
              >
                <a
                  href={data.songUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {data.title}
                  {data.explicit ? <ExplicitBadge /> : null}
                </a>
              </p>
              <p
                className="wrap-billboard-artist"
                title={`${data.artist} — ${data.album}`}
              >
                <a
                  href={data.artistUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {data.artist}
                </a>
                <span
                  className="wrap-billboard-sep"
                  aria-hidden="true"
                >
                  {" \u2192 "}
                </span>
                <a
                  href={data.albumUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {data.album}
                </a>
              </p>
              <div className="wrap-billboard-progress">
                <ProgressBar />
              </div>
            </div>
          </div>
        </div>
      </article>
    </ClockProvider>
  );
}
