"use client";

import type { SpotifyData } from "interfaces";
import type { StudyParams } from "util/wrapped-shader/params";
import { FIXTURE } from "../spotify-widget/fixture";
import { ClockProvider, ExplicitBadge, ProgressBar, SpotifyLogo } from "../spotify-widget/shared";
import { PROJECTS, PROJECTS_HEADING, projectCardStudy } from "./content";
import { FringeTile } from "./fringe-field";

const PROJECTS_HEADING_ID = "wrap-projects-heading";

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
      <ul className="wrap-deck">
        {PROJECTS.map((project, index) => (
          <DeckProjectCard
            key={project.title}
            project={project}
            index={index}
          />
        ))}
      </ul>
    </section>
  );
}

function DeckProjectCard({
  project,
  index
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const study = projectCardStudy(index).n;

  return (
    <li>
      <article className="wrap-card">
        <FringeTile
          className="wrap-card-liquid"
          study={study}
        />
        <div className="wrap-card-body">
          <p className="proto-kicker">{String(index + 1).padStart(2, "0")}</p>
          <h3 className="proto-title">{project.title}</h3>
          <p className="proto-artist">{project.description}</p>
        </div>
      </article>
    </li>
  );
}

export function DeckPlayer({
  params,
  data = FIXTURE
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
        className="wrap-card wrap-card-lead"
        aria-label="Currently playing"
      >
        <FringeTile
          className="wrap-card-liquid"
          params={params}
        />
        <div className="wrap-card-body wrap-dock-body">
          <p className="proto-kicker wrap-dock-kicker">
            <span className="wrap-now-kicker">
              <SpotifyLogo />
              Currently playing
            </span>
          </p>
          <div className="wrap-dock-row">
            <a
              className="wrap-dock-art-hit"
              href={data.albumUrl}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={data.albumImageUrl}
                alt={`${data.album} cover`}
                width={48}
                height={48}
                decoding="async"
                className="proto-art wrap-dock-art"
              />
            </a>
            <div className="wrap-dock-track">
              <p
                className="proto-title"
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
              <p className="proto-artist">
                <a
                  href={data.artistUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {data.artist}
                </a>
              </p>
            </div>
          </div>
          <div className="wrap-dock-progress">
            <ProgressBar times={false} />
          </div>
        </div>
      </article>
    </ClockProvider>
  );
}
