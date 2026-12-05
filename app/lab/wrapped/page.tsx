import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Studies } from "./Studies";

const display = Archivo({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Wrapped studies",
  robots: { index: false, follow: false }
};

export default function WrappedLabPage() {
  return <Studies displayClass={display.className} />;
}
