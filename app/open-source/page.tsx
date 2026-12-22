import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { openSource } from "@/lib/content";

export const metadata: Metadata = {
  title: "Open source",
  description: "Contributions Aadi Shah made to other people's projects, with a link to each pull request.",
};

export default function OpenSourcePage() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-14 sm:px-8">
      <Reveal>
        <p className="mono">Open source</p>
        <h1 className="display h1 mt-4 max-w-[14ch]">
          Code other people <span className="accent">reviewed</span>.
        </h1>
        <p className="lede mt-6">
          Every entry links to the pull request. No counts I cannot point at, and a proposal is called a proposal.
        </p>
      </Reveal>

      <ul className="mt-14">
        {openSource.map((o, i) => (
          <li key={o.reference + i}>
            <Reveal delay={i * 45}>
              <div className="grid items-baseline gap-2 border-t border-[color:var(--hair)] py-6 sm:grid-cols-[180px_minmax(0,1fr)_auto] sm:gap-8">
                <p className="text-[16px] font-medium">{o.project}</p>
                <div>
                  <p className="text-[15px] text-[color:var(--ink-70)]">{o.what}</p>
                  <p className="mono mt-1">
                    {o.href ? (
                      <a className="underline-grow" href={o.href} target="_blank" rel="noreferrer noopener">
                        {o.reference} ↗
                      </a>
                    ) : (
                      <span className="tbc-flag">link to confirm</span>
                    )}
                  </p>
                </div>
                <span className={`mono sm:text-right ${o.status === "merged" ? "!text-[color:var(--signal)]" : ""}`}>
                  {o.status === "unknown" ? "to confirm" : o.status}
                </span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
