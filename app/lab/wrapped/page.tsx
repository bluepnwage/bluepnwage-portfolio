import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Studies } from "./Studies";

const display = Archivo({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Wrapped studies",
  description: "Thirteen shader studies. Click one, tweak the sliders, export a PNG or a short video."
};

export default function WrappedLabPage() {
  return <Studies displayClass={display.className} />;
}
