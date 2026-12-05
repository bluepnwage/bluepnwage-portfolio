import { Archivo } from "next/font/google";
import { Harness } from "./harness";

const display = Archivo({
  subsets: ["latin"],
  display: "swap"
});

export default function ProtoSpotifyWidgetPage() {
  return <Harness displayClass={display.className} />;
}
