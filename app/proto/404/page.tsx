import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Harness } from "./harness";

const display = Archivo({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "404 prototypes",
  robots: { index: false, follow: false }
};

export default function Proto404Page() {
  return <Harness displayClass={display.className} />;
}
