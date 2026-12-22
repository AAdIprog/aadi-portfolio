import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { openSource } from "@/lib/content";

export const metadata: Metadata = {
  title: "Open source",
  description:
    "Pull requests Aadi Shah wrote, got reviewed and merged into other people's projects. Every entry links to the pull request itself.",
};

const total = openSource.reduce((n, group) => n + group.entries.length, 0);

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function when(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}

export default function OpenSourcePage() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-14 sm:px-8">
      <Reveal>
        <p className="mono">Open source</p>
        <h1 className="display h1 mt-4 max-w-[14ch]">
          Code other people <span className="accent">reviewed</span>.
        </h1>
        <p className="lede mt-6">
          {total} pull requests, merged into {openSource.length} projects that started without me. Every row links to
          the pull request itself, so you can read the diff and the review.
        </p>
      </Reveal>

      <div className="mt-16">
        {openSource.map((group, gi) => (
          <Reveal key={group.project} delay={gi * 40} className="mt-16 first:mt-0">
            <section>
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-[color:var(--hair)] pb-4">
                <h2 className="text-[20px] font-medium tracking-[-0.015em]">{group.project}</h2>
                <p className="mono">
                  <a
                    href={group.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="underline-grow !text-[color:var(--ink-70)]"
                  >
                    {group.href.replace("https://github.com/", "")} ↗
                  </a>
                  <span className="ml-4 text-[color:var(--ink-45)]">
                    {group.entries.length} merged
                  </span>
                </p>
              </div>

              <ul>
                {group.entries.map((entry) => (
                  <li
                    key={entry.href}
                    className="grid gap-1 border-b border-[color:var(--hair)] py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-10"
                  >
                    <p className="text-[15px] leading-relaxed text-[color:var(--ink-70)]">{entry.what}</p>
                    <p className="mono whitespace-nowrap sm:text-right">
                      <a
                        href={entry.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="underline-grow"
                      >
                        #{entry.pr} ↗
                      </a>
                      <span className="ml-3 text-[color:var(--ink-45)]">{when(entry.merged)}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
