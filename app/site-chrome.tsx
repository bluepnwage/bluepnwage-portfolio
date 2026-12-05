"use client";

import Header from "../components/Header";
import { MobileHeader } from "components/mobile-header";
import { SpotifyWidget } from "components/spotify-widget";
import { MobileSpotifyWidget } from "components/spotify-widget/mobile-spotify-widget";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function SiteChrome({ children }: { children: ReactNode }) {
  const path = usePathname();
  if (path === "/" || path.startsWith("/proto")) {
    return children;
  }

  return (
    <>
      <Header />
      <MobileHeader />
      <MobileSpotifyWidget />
      <main className="pb-16 md:pb-0 w-11/12 md:w-3/5 max-w-screen-lg mx-auto">
        {children}
        <SpotifyWidget />
      </main>
    </>
  );
}