import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Spotify widget proto",
  robots: { index: false, follow: false }
};

export default function ProtoLayout({ children }: { children: ReactNode }) {
  return children;
}
