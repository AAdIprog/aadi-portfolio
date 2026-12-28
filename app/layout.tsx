import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";

/**
 * Runs before anything paints. It decides once, up front, whether the intro
 * plays: only when JS is available, motion is welcome, and this session has not
 * seen it. No class means no overlay, which is how no-JS and reduced-motion
 * fall straight through to the hero.
 */
const introBoot = `try{if(!sessionStorage.getItem("as-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("intro-on")}}catch(e){}`;

/**
 * Absolute URLs in the metadata (the link preview image) resolve against this.
 * Production keeps its own domain; a preview deployment points at itself so the
 * preview link previews correctly too.
 */
const siteUrl =
  process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production" && process.env.VERCEL_BRANCH_URL
    ? `https://${process.env.VERCEL_BRANCH_URL}`
    : "https://aadi-portfolio-rho.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aadi Shah — frontend and full-stack developer",
    template: "%s — Aadi Shah",
  },
  description:
    "Aadi Shah builds interfaces in React and TypeScript, and ships pull requests into other people's open-source projects. Pune, India.",
  openGraph: {
    title: "Aadi Shah — frontend and full-stack developer",
    description: "Interfaces that hold up under real use. Projects, open source, honest status on each one.",
    type: "website",
    siteName: "Aadi Shah",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Aadi Shah — frontend and full-stack developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aadi Shah — frontend and full-stack developer",
    description: "Interfaces that hold up under real use. Projects, open source, honest status on each one.",
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f3eee6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" id="top">
      <body>
        <script dangerouslySetInnerHTML={{ __html: introBoot }} />
        <Preloader />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
