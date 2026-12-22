import type { Metadata } from "next";
import Link from "next/link";
import Radar from "@/components/Radar";
import Reveal from "@/components/Reveal";
import Tbc from "@/components/Tbc";
import { featured } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mission logs",
  description: "Projects Aadi Shah worked on, with his actual role and status on each one.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-32 sm:px-8">
      <Reveal>
        <p className="label label-accent">02 / Mission logs</p>
        <h1 className="headline mt-3 max-w-[18ch] text-ink">What is on the board</h1>
        <p className="lede mt-5">
          Four entries. Each one says what I actually did on it, and whether it is deployed, a prototype, or a team
          project I was one part of.
        </p>
      </Reveal>

      <Reveal delay={80}>
        <Radar projects={featured.map((p) => ({ slug: p.slug, name: p.name, blip: p.blip, status: p.statusKind }))} />
      </Reveal>

      <h2 className="label mt-14">Plain list</h2>
      <ul className="mt-4 divide-y divide-[color:var(--line)] border-y border-line">
        {featured.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="group grid gap-3 py-6 md:grid-cols-[minmax(0,1fr)_auto]">
              <div>
                <h3 className="font-display text-[24px] uppercase text-ink group-hover:text-accent">{p.name}</h3>
                <p className="mt-2 max-w-[62ch] text-[14px] leading-relaxed text-dim">{p.objective}</p>
                <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim">
                  Role · {p.role === "TBC" ? <Tbc value="TBC" /> : p.role}
                </p>
              </div>
              <span className="chip self-start">{p.statusKind === "unknown" ? "to confirm" : p.statusKind}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
