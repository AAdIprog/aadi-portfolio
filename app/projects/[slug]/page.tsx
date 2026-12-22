import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import Shot from "@/components/Shot";
import Tbc from "@/components/Tbc";
import { featured, TBC } from "@/lib/content";

export function generateStaticParams() {
  return featured.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = featured.find((p) => p.slug === slug);
  if (!project) return { title: "Not found" };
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
  ].filter((r) => r.v && r.v !== TBC);

  return (
    <article className="mx-auto max-w-shell px-5 pb-24 pt-12 sm:px-8">
      <Reveal>
        <Link href="/projects" className="mono underline-grow">
          ← Work
        </Link>
        <h1 className="display h1 mt-6 max-w-[16ch]">{p.name}</h1>
        <p className="lede mt-5">{p.objective}</p>
      </Reveal>

      <Reveal delay={60}>
        <dl className="mt-12 grid gap-6 border-y border-[color:var(--hair)] py-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="mono">Status</dt>
            <dd className="mt-2 text-[14.5px]">{p.status}</dd>
          </div>
          <div>
            <dt className="mono">My role</dt>
            <dd className="mt-2 text-[14.5px]">{p.role === "TBC" ? <Tbc value="TBC" /> : p.role}</dd>
          </div>
          {p.stack.filter((s) => s !== TBC).length > 0 && (
            <div>
              <dt className="mono">Stack</dt>
              <dd className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-[14.5px]">
                {p.stack
                  .filter((s) => s !== TBC)
                  .map((s) => (
                    <span key={s}>{s}</span>
                  ))}
              </dd>
            </div>
          )}
          {p.links.length > 0 && (
            <div>
              <dt className="mono">Links</dt>
              <dd className="mt-2 space-y-1 text-[14.5px]">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer noopener" className="block underline-grow">
                    {l.label} ↗
                  </a>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </Reveal>

      {p.roleNote && (
        <p className="mt-8 max-w-[62ch] border-l-2 border-[color:var(--signal)] pl-4 text-[14.5px] leading-relaxed text-[color:var(--ink-70)]">
          {p.roleNote}
        </p>
      )}

      {p.slug === "kubestellar-thanos-card" && (
        <div className="mt-12">
          <Shot src="/shots/kubestellar.png" alt="The Thanos status card pull request in the KubeStellar console" priority />
          <p className="mono mt-3">The merged pull request, as it appears on GitHub.</p>
        </div>
      )}

      <div className="mt-14">
        {rows.map((r, i) => (
          <Reveal key={r.k} delay={i * 40}>
            <div className="grid gap-2 border-t border-[color:var(--hair)] py-7 md:grid-cols-[220px_minmax(0,1fr)]">
              <h2 className="mono pt-1">{r.k}</h2>
              <p className="max-w-[64ch] text-[15px] leading-relaxed text-[color:var(--ink-70)]">
                {r.v === "TBC" ? <Tbc value="TBC" /> : r.v}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </article>
  );
}
