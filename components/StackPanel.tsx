"use client";

import { useState } from "react";

type Group = { id: string; label: string; caption: string; items: string[] };

export default function StackPanel({ groups }: { groups: Group[] }) {
  const [on, setOn] = useState<string[]>(groups.flatMap((g) => g.items.slice(0, 2)));

  const toggle = (item: string) =>
    setOn((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]));

  return (
    <div className="mt-10 space-y-14">
      {groups.map((g) => (
        <section key={g.id} className="relative">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[20px] font-medium tracking-[-0.01em]">{g.label}</h2>
            <p className="mono">{g.caption}</p>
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
                    className={`press flex w-full items-center justify-between gap-3 rounded-xl px-4 py-4 text-left transition-colors ${active ? "bg-[color:var(--paper-3)]" : "bg-[color:var(--paper-2)]"}`}
                  >
                    <span className={`font-mono text-[11px] uppercase tracking-[0.12em] ${active ? "text-[color:var(--ink)]" : "text-[color:var(--ink-45)]"}`}>
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${active ? "bg-[color:var(--signal)]" : "bg-[color:var(--hair)]"}`}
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
