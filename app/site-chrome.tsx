"use client";

import Header from "../components/Header";
import { MobileHeader } from "components/mobile-header";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function SiteChrome({ children }: { children: ReactNode }) {
  const path = usePathname();
  if (path === "/" || path.startsWith("/lab")) {
    return children;
  }

  return (
    <>
      <Header />
      <MobileHeader />
      <main
        data-site-main=""
        className="w-11/12 md:w-3/5 max-w-screen-lg mx-auto"
      >
        {children}
      </main>
    </>
  );
}