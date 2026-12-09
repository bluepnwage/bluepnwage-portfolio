import type { CSSProperties, ReactNode } from "react";
import { groundColorCss, type GroundColor } from "./ground-color";

function SkipLink() {
  return (
    <a
      className="home-skip"
      href="#home-content"
    >
      Skip to content
    </a>
  );
}

export function Page({
  displayClass,
  kind,
  direction,
  groundColor,
  ground,
  children
}: {
  displayClass: string;
  kind: string;
  direction?: string;
  groundColor?: GroundColor;
  ground?: ReactNode;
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
      style={style}
    >
      {ground}
      <SkipLink />
      <main
        id="home-content"
        className="wrap-main"
      >
        {children}
      </main>
    </div>
  );
}
