import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { openSource } from "@/lib/content";

export const metadata: Metadata = {
  title: "Open source",
  description:
    "Pull requests Aadi Shah wrote, got reviewed and merged into other people's projects, with links to the ones worth reading.",
};

const all = openSource.flatMap((group) =>
  group.entries.map((entry) => ({ ...entry, project: group.project }))
);

const total = all.length;
const projects = openSource.length;

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function when(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}

const highlights = all.filter((entry) => entry.highlight);

export default function OpenSourcePage() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-14 sm:px-8">
      <Reveal>
        <p className="mono">Open source</p>
        <h1 className="display h1 mt-4 max-w-[14ch]">
          Code other people <span className="accent">reviewed</span>.
        </h1>
        <p className="lede mt-6">
          {total} pull requests merged into {projects} projects that started without me: a Kubernetes console and its
          docs, a CNCF operator, an evaluation repo for LLM training data, and omegaUp&apos;s contest platform.
        </p>
      </Reveal>

      <Reveal delay={70}>
        <div className="mt-12 grid gap-px border-y border-[color:var(--hair)] py-7 sm:grid-cols-3">
          {[
            { k: "Merged pull requests", v: String(total) },
            { k: "Projects", v: String(projects) },
            { k: "Between", v: "Jan and Apr 2026" },
          ].map((s) => (
            <div key={s.k} className="sm:border-l sm:border-[color:var(--hair)] sm:pl-6 sm:first:border-l-0 sm:first:pl-0">
              <p className="display text-[clamp(1.9rem,3.2vw,2.6rem)] leading-none">{s.v}</p>
              <p className="mono mt-2">{s.k}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={110}>
        <div className="mt-12 grid gap-8 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <h2 className="mono">What the work was</h2>
          <div className="space-y-5 text-[15.5px] leading-relaxed text-[color:var(--ink-70)]">
            <p>
              Features built the way the project already builds them: a console card with its loading and error states,
              wired into the existing registry and the modal that adds it to a dashboard.
            </p>
            <p>
              Translation passes that needed the hardcoded strings pulled out of the docs first, a liveness probe added
              to a Go operator&apos;s manifest, an evaluation dataset expanded and a prompt aligned with its grader, and
              four fixes in omegaUp: a deadline badge, duplicate polling, JSON handling, and the Docker dev environment.
            </p>
            <p>
              Every one of them went through a maintainer&apos;s review before it merged. That is the part worth
              reading, so the ones below link straight to the pull request.
            </p>
          </div>
        </div>
      </Reveal>

      <section className="mt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-[color:var(--hair)] pb-4">
          <h2 className="mono">A few worth reading</h2>
          <p className="mono text-[color:var(--ink-45)]">{highlights.length} of {total}</p>
        </div>
        <ul>
          {highlights.map((entry) => (
            <li
              key={entry.href}
              className="grid gap-1 border-b border-[color:var(--hair)] py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-10"
            >
              <div>
                <p className="text-[15px] leading-relaxed text-[color:var(--ink-70)]">{entry.what}</p>
                <p className="mono mt-1 text-[color:var(--ink-45)]">
                  {entry.project} · {entry.repo}
                </p>
              </div>
              <p className="mono whitespace-nowrap sm:text-right">
                <a href={entry.href} target="_blank" rel="noreferrer noopener" className="underline-grow">
                  #{entry.pr} ↗
                </a>
                <span className="ml-3 text-[color:var(--ink-45)]">{when(entry.merged)}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
