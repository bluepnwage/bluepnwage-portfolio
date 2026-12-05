"use client";

import { BIO, CONTACTS } from "./content";

const [firstName, lastName] = BIO.name.split(" ");

export function PosterChrome() {
  return (
    <>
      <p className="proto-kicker wrap-kicker">
        frontend developer · {BIO.place}
      </p>
      <h1 className="wrap-poster-name">
        <span>{firstName}</span>
        <span>{lastName}</span>
      </h1>
      <p className="wrap-lede wrap-poster-lede">
        I&apos;m a frontend developer based in{" "}
        <a
          href={BIO.placeHref}
          rel="noreferrer"
          target="_blank"
        >
          {BIO.place}
        </a>
        . I work for the Collectivity of Saint-Martin, building their new website, and side projects that stay with the
        island.
      </p>
      <nav
        className="wrap-poster-contacts"
        aria-label="Contact"
      >
        {CONTACTS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            target={item.href.startsWith("http") ? "_blank" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </>
  );
}
