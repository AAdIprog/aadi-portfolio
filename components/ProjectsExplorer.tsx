"use client";

import { useMemo, useState } from "react";
import Pills from "./Pills";
import ExpandingSearch from "./ExpandingSearch";
import TransitionLink from "./TransitionLink";

type P = {
  slug: string;
  name: string;
  objective: string;
  role: string;
  status: string;
  statusKind: string;
  blip: { x: number; y: number };
};

export default function ProjectsExplorer({ projects }: { projects: P[] }) {
  const [view, setView] = useState("list");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return projects;
    return projects.filter(
      (p) => p.name.toLowerCase().includes(needle) || p.objective.toLowerCase().includes(needle)
    );
  }, [projects, q]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Pills
          label="Project view"
          value={view}
          onChange={setView}
          options={[
            { id: "list", label: "List" },
            { id: "radar", label: "Radar" },
          ]}
        />
        <ExpandingSearch value={q} onChange={setQ} placeholder="Name or objective" />
      </div>

      {view === "radar" ? (
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[color:var(--paper-2)]">
          <svg viewBox="0 0 100 56" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {[7, 13, 19, 25].map((r) => (
              <ellipse key={r} cx="50" cy="28" rx={r * 1.7} ry={r} fill="none" stroke="var(--hair)" strokeWidth="0.25" />
            ))}
            <line x1="50" y1="1" x2="50" y2="55" stroke="var(--hair)" strokeWidth="0.25" />
            <line x1="2" y1="28" x2="98" y2="28" stroke="var(--hair)" strokeWidth="0.25" />
            <g className="sweep-arm" style={{ transformOrigin: "50px 28px" }}>
              <path d="M50 28 L50 1 A27 27 0 0 1 74 12 Z" fill="var(--signal)" opacity="0.10" />
              <line x1="50" y1="28" x2="50" y2="1" stroke="var(--signal)" strokeWidth="0.3" opacity="0.7" />
            </g>
          </svg>
          {list.map((p) => (
            <TransitionLink
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="group absolute -translate-x-1/2 -translate-y-1/2"
            >
              <span className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-[color:var(--ink)] transition-transform group-hover:scale-150" />
              <span className="ml-4 whitespace-nowrap mono">{p.name}</span>
            </TransitionLink>
          ))}
          <style>{`
            .sweep-arm { animation: arm 6s linear infinite; }
            @keyframes arm { to { transform: rotate(360deg); } }
            @media (prefers-reduced-motion: reduce) { .sweep-arm { animation: none; } }
          `}</style>
        </div>
      ) : (
        <ul className="mt-8">
          {list.map((p, i) => (
            <li key={p.slug}>
              <TransitionLink
                href={`/projects/${p.slug}`}
                className="row-link grid items-baseline gap-2 border-t border-[color:var(--hair)] py-7 sm:grid-cols-[auto_1fr_auto] sm:gap-8"
              >
                <span className="mono">0{i + 1}</span>
                <div>
                  <h2 className="h3 row-title">
                    {p.name} <span className="row-arrow mono">↗</span>
                  </h2>
                  <p className="mt-2 max-w-[58ch] text-[14.5px] leading-relaxed text-[color:var(--ink-70)]">
                    {p.objective}
                  </p>
                  <p className="mono mt-2">Role · {p.role}</p>
                </div>
                <span className="mono sm:text-right">{p.status}</span>
              </TransitionLink>
            </li>
          ))}
          {list.length === 0 && <li className="mono border-t border-[color:var(--hair)] py-10">Nothing matches that.</li>}
        </ul>
      )}
    </div>
  );
}
