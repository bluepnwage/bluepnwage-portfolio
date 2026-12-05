import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Home proto",
  robots: { index: false, follow: false }
};

export default function ProtoHomeLayout({ children }: { children: ReactNode }) {
  return children;
}
