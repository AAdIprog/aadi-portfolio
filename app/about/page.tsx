import type { Metadata } from "next";
import PortraitSwap from "@/components/PortraitSwap";
import Reveal from "@/components/Reveal";
import { profile } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Aadi Shah: computer science student in Pune, co-founder of a two-person web studio, and an open source contributor since 2025.",
};

const file = [
  { k: "Name", v: profile.name },
  { k: "Base", v: profile.base },
  { k: "Studying", v: "B.Tech Computer Science and Engineering" },
  { k: "Where", v: `${profile.training}, 2025 to ${profile.graduation}` },
  { k: "Specialisation", v: profile.specialisation },
  { k: "CGPA", v: "9.23 / 10" },
];

const also = [
  { k: "Competitive programming", v: "Java, on and off since school" },
  { k: "Certifications", v: "freeCodeCamp" },
  { k: "Hacktoberfest", v: "2025" },
  { k: "Open source", v: "Contributing since 2025" },
];

export default function About() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-14 sm:px-8">
      <Reveal>
        <p className="mono">About</p>
        <h1 className="display h1 mt-4 max-w-[16ch]">
          The person doing the <span className="accent">work</span>.
        </h1>
      </Reveal>

      <div className="mt-14 grid gap-12 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
        <Reveal>
          <div className="mb-10">
            <PortraitSwap />
          </div>
          <dl className="border-t border-[color:var(--hair)]">
            {file.map((row) => (
              <div
                key={row.k}
                className="flex flex-col gap-1 border-b border-[color:var(--hair)] py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <dt className="mono">{row.k}</dt>
                <dd className="text-[15px] leading-snug sm:text-right">{row.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={70}>
          <div className="space-y-6 text-[16.5px] leading-relaxed text-[color:var(--ink-70)]">
            <p className="text-[19px] leading-relaxed text-[color:var(--ink)]">
              I am Aadi. I am studying computer science in Pune, and I build for the web, mostly the front of it.
            </p>

            <p>
              What I care about is the part that is easy to skip. The loading state nobody designed, the error message
              that explains nothing, the moment a page changes under your hand and the layout jumps. Most of my work
              goes into making those feel like they were meant, because people notice them even when they cannot name
              them.
            </p>

            <p>
              Most of what I know came from shipping into codebases I did not write. Since 2025 I have been sending pull
              requests to open source projects: a Kubernetes console and its documentation, a CNCF operator, an online
              judge used by schools. Thirteen have been merged. Every one of them went through a maintainer telling me,
              politely, that my first version was wrong, which is the fastest education I have found.
            </p>

            <p>
              I also co-founded a two-person studio, Kachmo. I do the engineering, my partner does delivery. Client work
              taught me that a site is not finished when it looks right. For one client I built the CMS behind the site,
              where every section of every page is a row in a table, so they add, remove or rewrite anything themselves
              without touching code or waiting on me.
            </p>

            <p>
              At college I specialise in artificial intelligence and keep a 9.23 CGPA. I write Java for competitive
              programming, Python when the problem is data, and Go and Rust when I want to know what the other side of
              the stack feels like.
            </p>

            <p>
              This site is meant to survive a conversation about any line on it. Every project says the role I actually
              had and where it stands today, because the alternative is a page that falls apart the first time someone
              asks a question.
            </p>
          </div>
        </Reveal>
      </div>

      <section className="mt-20">
        <h2 className="mono">Experience</h2>
        <div className="mt-4 border-t border-[color:var(--hair)]">
          {profile.experience.map((e) => (
            <div
              key={e.org}
              className="grid gap-2 border-b border-[color:var(--hair)] py-6 md:grid-cols-[220px_minmax(0,1fr)]"
            >
              <div>
                <p className="text-[15px] font-medium">{e.role}</p>
                <p className="mono mt-1">{e.org}</p>
              </div>
              <p className="text-[15px] leading-relaxed text-[color:var(--ink-70)]">{e.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="mono">Also</h2>
        <div className="mt-4 grid gap-px border-t border-[color:var(--hair)] pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {also.map((a) => (
            <div key={a.k} className="lg:border-l lg:border-[color:var(--hair)] lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
              <p className="mono">{a.k}</p>
              <p className="mt-1 text-[14.5px] leading-snug text-[color:var(--ink-70)]">{a.v}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
