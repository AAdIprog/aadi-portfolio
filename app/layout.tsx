import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://aadi-portfolio.vercel.app"),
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
