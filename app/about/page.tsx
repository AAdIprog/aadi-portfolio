import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { profile } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Who Aadi Shah is: base, training, specialisation and experience, in plain language.",
};

export default function About() {
  const file = [
    { k: "Name", v: profile.name },
    { k: "Base", v: profile.base },
    { k: "Specialisation", v: profile.specialisation },
    { k: "Training", v: profile.training },
    { k: "Graduating", v: profile.graduation },
  ];

  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-14 sm:px-8">
      <Reveal>
        <p className="mono">About</p>
        <h1 className="display h1 mt-4 max-w-[14ch]">
          The person doing the <span className="accent">work</span>.
        </h1>
      </Reveal>

      <div className="mt-14 grid gap-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <Reveal>
          <dl className="border-t border-[color:var(--hair)]">
            {file.map((row) => (
              <div key={row.k} className="flex items-baseline justify-between gap-6 border-b border-[color:var(--hair)] py-4">
                <dt className="mono">{row.k}</dt>
                <dd className="text-right text-[15px]">{row.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={70}>
          <div className="space-y-5 text-[16px] leading-relaxed text-[color:var(--ink-70)]">
            <p className="text-[18px] text-[color:var(--ink)]">{profile.shortBio}</p>
            <p>
              I care about interfaces that behave: states that exist, errors that explain themselves, layouts that
              survive a long job title and a small phone. Most of what I know came from shipping into other people&apos;s
              codebases and being told, politely, that my first version was wrong.
            </p>
            <p>
              I do not claim to be an expert in everything on the stack page. I claim to have used those tools on real
              work, and to say so when something was a prototype.
            </p>
          </div>
        </Reveal>
      </div>

      <section className="mt-20">
        <h2 className="mono">Experience</h2>
        <div className="mt-4 border-t border-[color:var(--hair)]">
          {profile.experience.map((e) => (
            <div key={e.org} className="grid gap-2 border-b border-[color:var(--hair)] py-6 md:grid-cols-[220px_minmax(0,1fr)]">
              <div>
                <p className="text-[15px] font-medium">{e.role}</p>
                <p className="mono mt-1">{e.org}</p>
              </div>
              <p className="text-[15px] leading-relaxed text-[color:var(--ink-70)]">{e.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
