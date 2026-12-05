import { Archivo } from "next/font/google";
import { HomeView } from "./home-view";

const display = Archivo({
  subsets: ["latin"],
  display: "swap"
});

export default function Home() {
  return <HomeView displayClass={display.className} />;
}
