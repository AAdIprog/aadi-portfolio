import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import Tbc from "@/components/Tbc";
import { featured } from "@/lib/content";

export function generateStaticParams() {
  return featured.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = featured.find((p) => p.slug === slug);
  if (!project) return { title: "Mission not found" };
  return { title: project.name, description: project.objective };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = featured.find((x) => x.slug === slug);
  if (!p) notFound();

  const rows = [
    { k: "Problem", v: p.problem },
    { k: "Approach", v: p.approach },
    { k: "My specific contribution", v: p.contribution },
    { k: "Result", v: p.result },
    { k: "What I would change", v: p.changes },
  ];

  return (
    <article className="mx-auto max-w-shell px-5 pb-24 pt-32 sm:px-8">
      <Reveal>
        <Link href="/projects" className="label hover:text-accent">
          ← Mission logs
        </Link>
        <h1 className="display mt-5 text-[clamp(2.2rem,6vw,4.4rem)] text-ink">{p.name}</h1>
        <p className="lede mt-4 text-ink/85">{p.objective}</p>
      </Reveal>

      <Reveal delay={70}>
        <dl className="panel corner relative mt-10 grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          <div className="px-5 py-4">
            <dt className="label">Status</dt>
            <dd className="mt-2 text-[13.5px] text-ink">{p.status}</dd>
          </div>
          <div className="px-5 py-4">
            <dt className="label">My role</dt>
            <dd className="mt-2 text-[13.5px] text-ink">
              {p.role === "TBC" ? <Tbc value="TBC" /> : p.role}
            </dd>
          </div>
          <div className="px-5 py-4">
            <dt className="label">Stack</dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span key={s} className="chip">
                  {s === "TBC" ? <Tbc value="TBC" /> : s}
                </span>
              ))}
            </dd>
          </div>
          <div className="px-5 py-4">
            <dt className="label">Links</dt>
            <dd className="mt-2 space-y-1 text-[13.5px]">
              {p.links.length === 0 && <Tbc value="TBC" />}
              {p.links.map((l) => (
                <a key={l.href} className="link block" href={l.href} target="_blank" rel="noreferrer noopener">
                  {l.label} ↗
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </Reveal>

      {p.roleNote && (
        <p className="mt-6 max-w-[70ch] border-l-2 border-[color:var(--accent-2)] pl-4 text-[13.5px] leading-relaxed text-dim">
          {p.roleNote}
        </p>
      )}

      <div className="mt-12 divide-y divide-[color:var(--line)] border-y border-line">
        {rows.map((r, i) => (
          <Reveal key={r.k} delay={i * 40}>
            <div className="grid gap-2 py-6 md:grid-cols-[240px_minmax(0,1fr)]">
              <h2 className="label label-accent pt-1">{r.k}</h2>
              <p className="max-w-[68ch] text-[14.5px] leading-relaxed text-dim">
                {r.v === "TBC" ? <Tbc value="TBC" /> : r.v}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="mt-8 font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim">
        Screenshots and clips: <Tbc value="TBC" />
      </p>
    </article>
  );
}
