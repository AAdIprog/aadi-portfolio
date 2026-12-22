"use client";

import Link from "next/link";
import { useState } from "react";

type Blip = { slug: string; name: string; blip: { x: number; y: number }; status: string };

export default function Radar({ projects }: { projects: Blip[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="panel corner relative mt-10 overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <p className="label">Radar · 4 contacts</p>
        <p className="label">{active ? "Locked" : "Sweeping"}</p>
      </div>
      <div className="relative aspect-[16/10] w-full">
        <svg viewBox="0 0 100 62" className="absolute inset-0 h-full w-full" role="img" aria-label="Radar of projects">
          {[8, 16, 24, 30].map((r) => (
            <ellipse key={r} cx="50" cy="31" rx={r * 1.6} ry={r} fill="none" stroke="var(--line)" strokeWidth="0.2" />
          ))}
          <line x1="50" y1="1" x2="50" y2="61" stroke="var(--line)" strokeWidth="0.2" />
          <line x1="2" y1="31" x2="98" y2="31" stroke="var(--line)" strokeWidth="0.2" />
          <g className="radar-sweep" style={{ transformOrigin: "50px 31px" }}>
            <path d="M50 31 L50 1 A30 30 0 0 1 78 16 Z" fill="var(--accent)" opacity="0.14" />
            <line x1="50" y1="31" x2="50" y2="1" stroke="var(--accent)" strokeWidth="0.35" opacity="0.8" />
          </g>
        </svg>

        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            onMouseEnter={() => setActive(p.slug)}
            onFocus={() => setActive(p.slug)}
            onMouseLeave={() => setActive(null)}
            onBlur={() => setActive(null)}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${p.blip.x}%`, top: `${p.blip.y}%` }}
          >
            <span className="relative flex h-3 w-3 items-center justify-center">
              <span className="absolute h-3 w-3 rounded-full bg-accent/25 animate-ping" />
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <span
              className={`absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] transition-opacity ${
                active === p.slug ? "text-accent opacity-100" : "text-dim opacity-70"
              }`}
            >
              {p.name}
            </span>
          </Link>
        ))}
      </div>
      <style>{`
        .radar-sweep{animation:sweep 5.5s linear infinite}
        @keyframes sweep{to{transform:rotate(360deg)}}
        @media (prefers-reduced-motion: reduce){.radar-sweep{animation:none}}
      `}</style>
    </div>
  );
}
