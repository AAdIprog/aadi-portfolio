"use client";

import { useState } from "react";

type Group = { id: string; label: string; caption: string; items: string[] };

export default function StackPanel({ groups }: { groups: Group[] }) {
  const [on, setOn] = useState<string[]>(groups.flatMap((g) => g.items.slice(0, 2)));

  const toggle = (item: string) =>
    setOn((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]));

  return (
    <div className="mt-10 space-y-6">
      {groups.map((g) => (
        <section key={g.id} className="panel corner relative p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-[22px] uppercase text-ink">{g.label}</h2>
            <p className="label">{g.caption}</p>
          </div>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {g.items.map((item) => {
              const active = on.includes(item);
              return (
                <li key={item}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggle(item)}
                    className={`flex w-full items-center justify-between gap-3 border px-3 py-3 text-left transition-colors ${
                      active ? "border-accent/60 bg-[color:var(--accent-soft)]" : "border-line"
                    }`}
                  >
                    <span className={`font-mono text-[11px] uppercase tracking-[0.12em] ${active ? "text-accent" : "text-dim"}`}>
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${active ? "bg-accent shadow-[0_0_10px_var(--glow)]" : "bg-[color:var(--line-strong)]"}`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
