"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { groundColorCss, type GroundColor } from "./ground-color";

export function SkipLink() {
  return (
    <a
      className="home-skip"
      href="#home-content"
    >
      Skip to content
    </a>
  );
}

export function ProtoNav({ homeHref = "/proto/home" }: { homeHref?: string }) {
  return (
    <nav
      className="home-nav"
      aria-label="Primary"
    >
      <Link
        href={homeHref}
        aria-current="page"
      >
        Home
      </Link>
      <Link href="/recipes">Recipes</Link>
    </nav>
  );
}

export function Page({
  displayClass,
  kind,
  direction,
  groundColor,
  ground,
  homeHref,
  player,
  children
}: {
  displayClass: string;
  kind: string;
  direction?: string;
  groundColor?: GroundColor;
  ground?: ReactNode;
  homeHref?: string;
  player?: boolean;
  children: ReactNode;
}) {
  const style = groundColor
    ? ({ "--home-bg": groundColorCss(groundColor) } as CSSProperties)
    : undefined;

  return (
    <div
      className={`wrap-page ${displayClass}`}
      data-kind={kind}
      data-direction={direction}
      data-player={player === false ? "off" : player ? "" : undefined}
      style={style}
    >
      {ground}
      <SkipLink />
      <header className="wrap-head">
        <ProtoNav homeHref={homeHref} />
      </header>
      <main
        id="home-content"
        className="wrap-main"
      >
        {children}
      </main>
    </div>
  );
}
