import "../styles/globals.css";
import { AnalyticsWrapper } from "../components/AnalyticsWrapper";
import { Metadata } from "next";
import { SiteChrome } from "./site-chrome";

export const metadata: Metadata = {
  title: {
    template: "Agis Carty | %s",
    default: "Agis Carty | Front-end Developer"
  },
  description: "Aspiring JavaScript developer who loves building websites.",
  openGraph: {
    title: "Agis Carty | %s",
    description: "Aspiring JavaScript developer who loves building websites.",
    images: [{ url: "https://bluepnwage-portfolio.vercel.app/bluepnwage.jpg" }],
    siteName: "Agis Carty"
  },
  keywords: ["JavaScript", "React", "Portfolio", "Next.Js", "Saint Martin", "SXM"]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className="dark"
      data-scroll-behavior="smooth"
    >
      <head>
        <link
          rel="canonical"
          href="https://bluepnwage-portfolio.vercel.app/"
        />
      </head>
      <body className="bg-background  dark:bg-neutral-900 duration-200 ease-out dark:text-gray-200 text-gray-900">
        <SiteChrome>{children}</SiteChrome>
        <AnalyticsWrapper />
      </body>
    </html>
  );
}
