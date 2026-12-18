import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Gallery } from "./Gallery";

const display = Archivo({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Studio plates",
  robots: { index: false, follow: false }
};

export default function StudioLabPage() {
  return <Gallery displayClass={display.className} />;
}
