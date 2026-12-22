import type { Metadata } from "next";
import { openQuestions } from "@/lib/content";

export const metadata: Metadata = { title: "Needs your confirmation", robots: { index: false, follow: false } };

export default function Review() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-32 sm:px-8">
      <p className="mono">Internal · not for launch</p>
      <h1 className="display h2 mt-3">Everything still marked to confirm</h1>
      <p className="lede mt-5">
        The site renders a dashed amber marker wherever a fact is unknown. This page is the same list in one place, so
        nothing invented has to survive to launch.
      </p>
      <ol className="mt-10 space-y-3">
        {openQuestions.map((q, i) => (
          <li key={q} className="flex gap-4 border-b border-[color:var(--hair)] pb-3">
            <span className="mono !text-[color:var(--signal)]">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-[14px] leading-relaxed text-[color:var(--ink-70)]">{q}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
