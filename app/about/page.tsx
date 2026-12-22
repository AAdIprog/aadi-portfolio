import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { profile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pilot dossier",
  description: "Who Aadi Shah is: base, training, specialisation and experience, in plain language.",
};

export default function About() {
  const file = [
    { k: "Call sign", v: profile.callsign },
    { k: "Name", v: profile.name },
    { k: "Base", v: profile.base },
    { k: "Specialisation", v: profile.specialisation },
    { k: "Training", v: profile.training },
    { k: "Graduating", v: profile.graduation },
  ];

  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-32 sm:px-8">
      <Reveal>
        <p className="label label-accent">01 / Pilot dossier</p>
        <h1 className="headline mt-3 max-w-[16ch] text-ink">Who is flying this</h1>
      </Reveal>

      <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Reveal>
          <dl className="panel corner relative divide-y divide-[color:var(--line)]">
            {file.map((row) => (
              <div key={row.k} className="flex items-baseline justify-between gap-6 px-5 py-3.5">
                <dt className="label">{row.k}</dt>
                <dd className="text-right font-mono text-[12px] uppercase tracking-[0.08em] text-ink">{row.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={80}>
          <div className="space-y-5 text-[14.5px] leading-relaxed text-dim">
            <p className="text-ink/90">{profile.shortBio}</p>
            <p>
              I care about interfaces that behave: states that exist, errors that explain themselves, layouts that
              survive a long job title and a small phone. Most of what I know came from shipping into other people&apos;s
              codebases and getting told, politely, that my first version was wrong.
            </p>
            <p>
              I do not claim to be an expert in everything on the stack page. I claim to have used those tools on real
              work, and to say so when something was a prototype.
            </p>
          </div>
        </Reveal>
      </div>

      <section className="mt-16">
        <h2 className="label label-accent">Experience</h2>
        <ul className="mt-5 divide-y divide-[color:var(--line)] border-y border-line">
          {profile.experience.map((e) => (
            <li key={e.org} className="grid gap-2 py-5 md:grid-cols-[220px_minmax(0,1fr)]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{e.role}</p>
                <p className="mt-1 font-display text-[20px] uppercase text-ink">{e.org}</p>
              </div>
              <p className="text-[14px] leading-relaxed text-dim">{e.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
