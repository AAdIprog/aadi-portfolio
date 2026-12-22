import Link from "next/link";
import Reveal from "@/components/Reveal";
import Tbc from "@/components/Tbc";
import { featured, profile, contact } from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* ---------- RUNWAY ---------- */}
      <section className="mx-auto flex min-h-[92svh] max-w-shell flex-col justify-end px-5 pb-16 pt-32 sm:px-8">
        <Reveal>
          <p className="label label-accent">00 / Runway · {profile.base}</p>
        </Reveal>

        <Reveal delay={60}>
          <h1 className="display mt-5 text-[clamp(3rem,12vw,9rem)] text-ink">
            Aadi
            <br />
            Shah<span className="text-accent">.</span>
          </h1>
        </Reveal>

        <Reveal delay={120}>
          <p className="lede mt-6 max-w-[52ch] text-ink/80">{profile.positioning}</p>
        </Reveal>

        <Reveal delay={180}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="btn btn-solid">
              View missions
            </Link>
            <Link href="/contact" className="btn">
              Open a channel
            </Link>
            <span className="chip">Call sign {profile.callsign}</span>
            <span className="chip">Graduating {profile.graduation}</span>
          </div>
        </Reveal>
      </section>

      {/* ---------- READOUT STRIP ---------- */}
      <section aria-label="At a glance" className="border-y border-line bg-[color:var(--bg-raise)]/60">
        <div className="mx-auto grid max-w-shell grid-cols-2 gap-px px-5 sm:px-8 md:grid-cols-4">
          {[
            { k: "Base", v: profile.base },
            { k: "Specialisation", v: profile.specialisation },
            { k: "Training", v: profile.training },
            { k: "Open source", v: "Merged into KubeStellar, OpenKruise" },
          ].map((item) => (
            <div key={item.k} className="border-l border-line px-4 py-5 first:border-l-0">
              <p className="label">{item.k}</p>
              <p className="mt-2 text-[13.5px] leading-snug text-ink/85">{item.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- FEATURED MISSIONS ---------- */}
      <section className="mx-auto max-w-shell px-5 py-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label label-accent">02 / Mission logs</p>
            <h2 className="headline mt-3 text-ink">Three on the board</h2>
          </div>
          <Link href="/projects" className="link font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
            All missions
          </Link>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {featured.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 70}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="corner panel group relative flex h-full flex-col p-5 transition-colors hover:border-accent/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="label">0{i + 1}</span>
                    <span className="chip">{p.statusKind === "unknown" ? <Tbc value="TBC" /> : p.statusKind}</span>
                  </div>
                  <h3 className="mt-6 font-display text-[26px] uppercase leading-none text-ink group-hover:text-accent">
                    {p.name}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-dim">{p.objective}</p>
                  <p className="mt-auto pt-6 font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim">
                    Role · {p.role}
                  </p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- CONTACT TEASER ---------- */}
      <section className="border-t border-line">
        <div className="mx-auto flex max-w-shell flex-col gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label label-accent">05 / Radio tower</p>
            <h2 className="headline mt-3 text-ink">Say something</h2>
            <p className="lede mt-4">
              Mail lands in my inbox directly. No form, no CRM, no sequence.
            </p>
          </div>
          <a href={`mailto:${contact.email}`} className="btn btn-solid">
            {contact.email}
          </a>
        </div>
      </section>
    </>
  );
}
