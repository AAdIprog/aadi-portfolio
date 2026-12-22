import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { openSource } from "@/lib/content";

export const metadata: Metadata = {
  title: "Squadron ops",
  description: "Open-source contributions: what changed, where, and whether it merged.",
};

const statusStyle: Record<string, string> = {
  merged: "border-accent/50 text-accent",
  open: "border-[color:var(--accent-2)]/60 text-[color:var(--accent-2)]",
  "in review": "border-[color:var(--accent-2)]/60 text-[color:var(--accent-2)]",
  unknown: "border-line text-dim",
};

export default function OpenSourcePage() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-32 sm:px-8">
      <Reveal>
        <p className="label label-accent">03 / Squadron ops</p>
        <h1 className="headline mt-3 max-w-[18ch] text-ink">Work that other people reviewed</h1>
        <p className="lede mt-5">
          Every entry links to the pull request. Nothing here is a count I cannot point at.
        </p>
      </Reveal>

      <ul className="mt-12 divide-y divide-[color:var(--line)] border-y border-line">
        {openSource.map((o, i) => (
          <li key={o.reference + i}>
            <Reveal delay={i * 50}>
              <div className="grid items-baseline gap-3 py-5 md:grid-cols-[160px_minmax(0,1fr)_auto]">
                <p className="font-display text-[19px] uppercase text-ink">{o.project}</p>
                <div>
                  <p className="text-[14px] text-ink/85">{o.what}</p>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-dim">
                    {o.href ? (
                      <a className="link" href={o.href} target="_blank" rel="noreferrer noopener">
                        {o.reference} ↗
                      </a>
                    ) : (
                      <span className="tbc">{o.reference === "TBC" ? "link to confirm" : o.reference}</span>
                    )}
                  </p>
                </div>
                <span className={`chip ${statusStyle[o.status]}`}>{o.status === "unknown" ? "to confirm" : o.status}</span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <p className="mt-8 max-w-[60ch] text-[13px] leading-relaxed text-dim">
        If a proposal or application of mine is ever mentioned anywhere else, it is a proposal until it is a
        selection. Nothing on this page has been promoted beyond what the linked PR shows.
      </p>
    </div>
  );
}
