import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Missing } from "./_not-found/view";

const display = Archivo({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false }
};

export default function NotFound() {
  return <Missing displayClass={display.className} />;
}
