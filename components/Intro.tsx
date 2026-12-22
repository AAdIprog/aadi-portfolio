"use client";

import { useEffect, useState } from "react";

const KEY = "eddie-intro-played";

export default function Intro() {
  const [state, setState] = useState<"idle" | "playing" | "done">("idle");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setState("done");
      return;
    }
    if (sessionStorage.getItem(KEY) === "1") {
      setState("done");
      return;
    }
    setState("playing");
    const id = window.setTimeout(() => {
      sessionStorage.setItem(KEY, "1");
      setState("done");
    }, 3000);
    return () => window.clearTimeout(id);
  }, []);

  const skip = () => {
    sessionStorage.setItem(KEY, "1");
    setState("done");
  };

  if (state !== "playing") return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[color:var(--bg)]"
      role="status"
      aria-live="polite"
    >
      <div className="intro-runway" aria-hidden="true" />
      <p className="label label-accent relative z-10">Cleared for takeoff</p>
      <p className="display relative z-10 mt-3 text-center text-[clamp(1.6rem,6vw,3rem)] text-ink">
        EDDIE <span className="text-accent">·</span> Pune
      </p>
      <div className="relative z-10 mt-6 h-px w-[min(60vw,420px)] overflow-hidden bg-line">
        <span className="intro-bar block h-full bg-accent" />
      </div>
      <button type="button" onClick={skip} className="btn relative z-10 mt-8">
        Skip intro
      </button>
      <style>{`
        .intro-runway{position:absolute;inset:0;background-image:
          linear-gradient(var(--grid) 1px, transparent 1px),
          linear-gradient(90deg, var(--grid) 1px, transparent 1px);
          background-size:80px 80px;mask-image:radial-gradient(ellipse at 50% 60%, #000 20%, transparent 75%);
          animation:runway 3s linear forwards}
        @keyframes runway{from{background-position:0 0,0 0;transform:scale(1)}to{background-position:0 240px,0 0;transform:scale(1.12)}}
        .intro-bar{width:0;animation:fill 3s linear forwards}
        @keyframes fill{to{width:100%}}
      `}</style>
    </div>
  );
}
