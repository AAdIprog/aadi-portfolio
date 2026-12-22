import Link from "next/link";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import Rolling from "@/components/Rolling";
import TransitionLink from "@/components/TransitionLink";
import { featured, profile } from "@/lib/content";

const shown = featured.slice(0, 3);

export default function Home() {
  return (
    <>
      {/* ---------------- hero ---------------- */}
      <section className="mx-auto max-w-shell px-5 pb-16 pt-[clamp(3rem,10vh,7rem)] sm:px-8">
        <Reveal>
          <p className="mono">Frontend and full stack · {profile.base}</p>
        </Reveal>

        <Reveal delay={60}>
          <h1 className="display h1 mt-6 max-w-[15ch]">
            Interfaces that <span className="accent">hold</span> up.
          </h1>
        </Reveal>

        <Reveal delay={120}>
          <p className="lede mt-8">
            I&apos;m Aadi. I build them in React and TypeScript, and I spend the last ten percent on the parts people
            feel but never notice: the press, the transition, the moment a slow image arrives.
          </p>
        </Reveal>

        <Reveal delay={180}>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Magnetic strength={7}>
              <Link href="/projects" className="sweep press">
                See the work
                <span aria-hidden="true">→</span>
              </Link>
            </Magnetic>
            <Link href="/contact" className="mono underline-grow">
              Or say hello
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ---------------- receipts ---------------- */}
      <section className="mx-auto max-w-shell px-5 sm:px-8" aria-label="At a glance">
        <div className="rule" />
        <dl className="grid grid-cols-1 gap-y-8 py-10 sm:grid-cols-3">
          {[
            { k: "Merged pull requests", v: "13", note: "into other people's repos" },
            { k: "Repositories", v: "8", note: "KubeStellar, OpenKruise, omegaUp" },
            { k: "Projects on this site", v: "4", note: "each with its real status" },
          ].map((s, i) => (
            <Reveal key={s.k} delay={i * 70}>
              <div className="flex items-baseline gap-4">
                <dd className="display text-[clamp(2.6rem,5vw,3.6rem)] leading-none">
                  <Rolling value={s.v} />
                </dd>
                <div>
                  <dt className="mono">{s.k}</dt>
                  <p className="mt-1 text-[13px] text-[color:var(--ink-45)]">{s.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </dl>
        <div className="rule" />
      </section>

      {/* ---------------- work ---------------- */}
      <section className="mx-auto max-w-shell px-5 pt-20 sm:px-8">
        <div className="flex items-baseline justify-between">
          <h2 className="mono">Selected work</h2>
          <Link href="/projects" className="mono underline-grow">
            All four
          </Link>
        </div>

        <ul className="mt-6">
          {shown.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 60}>
                <TransitionLink
                  href={`/projects/${p.slug}`}
                  className="row-link group grid items-center gap-6 border-t border-[color:var(--hair)] py-8 sm:grid-cols-[1fr_320px]"
                >
                  <div>
                    <div className="flex items-baseline gap-4">
                      <span className="mono">0{i + 1}</span>
                      <h3 className="h3 row-title">{p.name}</h3>
                      <span className="row-arrow mono">↗</span>
                    </div>
                    <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-[color:var(--ink-70)]">
                      {p.objective}
                    </p>
                    <p className="mono mt-3">Role · {p.role}</p>
                  </div>
                  <p className="mono justify-self-start sm:justify-self-end">
                    {p.statusKind === "merged" ? "Merged" : "Status"} · {p.status}
                  </p>
                </TransitionLink>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="rule" />
      </section>

      {/* ---------------- how I work ---------------- */}
      <section className="mx-auto max-w-shell px-5 pt-20 sm:px-8">
        <h2 className="mono">How I work</h2>
        <div className="mt-6 grid gap-px sm:grid-cols-3">
          {[
            {
              t: "Ship the awkward part first",
              d: "The loading state, the empty state, the error nobody designed. If those are wrong, the pretty screen is a lie.",
            },
            {
              t: "Say what I actually did",
              d: "If a teammate wrote the solver, the case study says so. Every project here carries its real role and status.",
            },
            {
              t: "Measure, then trim",
              d: "Motion that earns its place stays. Motion that only decorates gets cut, because it costs frames on a mid-range phone.",
            },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 70}>
              <div className="border-t border-[color:var(--hair)] pt-5 sm:border-t-0 sm:border-l sm:pl-6 sm:pt-0">
                <h3 className="text-[17px] font-medium tracking-[-0.01em]">{c.t}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[color:var(--ink-70)]">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
