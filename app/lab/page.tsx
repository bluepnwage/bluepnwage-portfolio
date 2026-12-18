import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Index } from "./Index";

const display = Archivo({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Lab",
  robots: { index: false, follow: false }
};

export default function LabPage() {
  return <Index displayClass={display.className} />;
}
