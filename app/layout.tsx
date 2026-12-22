import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Nav from "@/components/Nav";
import JetStage from "@/components/JetStage";
import Intro from "@/components/Intro";

export const metadata: Metadata = {
  metadataBase: new URL("https://aadishah.example"),
  title: {
    default: "Aadi Shah — Frontend and full-stack developer",
    template: "%s — Aadi Shah",
  },
  description:
    "Aadi Shah builds interfaces in React and TypeScript, and ships pull requests into other people's open-source projects. Call sign EDDIE. Based in Pune.",
  openGraph: {
    title: "Aadi Shah — Frontend and full-stack developer",
    description:
      "Interfaces that hold up under real use. Open-source contributions, real projects, honest status on each one.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="cockpit">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="hud-bg" aria-hidden="true" />
        <div className="hud-scan" aria-hidden="true" />
        <JetStage />
        <Intro />
        <Nav />
        <main id="main" className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
