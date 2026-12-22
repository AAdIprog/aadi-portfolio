"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const JetScene = dynamic(() => import("./JetScene"), { ssr: false });

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export default function JetStage() {
  const [mode, setMode] = useState<"pending" | "3d" | "still">("pending");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 640px)").matches;
    if (reduced || small || !supportsWebGL()) {
      setMode("still");
      return;
    }
    const id = window.setTimeout(() => setMode("3d"), 350);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5]"
      style={{ contain: "strict" }}
    >
      {mode === "3d" && <JetScene reduced={false} />}
      {mode === "still" && <JetStill />}
    </div>
  );
}

function JetStill() {
  return (
    <svg
      viewBox="0 0 600 400"
      className="absolute right-[-6%] top-[16%] h-auto w-[70vw] max-w-[720px] opacity-70 md:right-[2%]"
      role="presentation"
    >
      <defs>
        <linearGradient id="jetBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22303c" />
          <stop offset="100%" stopColor="#0d151d" />
        </linearGradient>
      </defs>
      <g transform="translate(300 200) rotate(-8)">
        <path d="M-150 0 L120 -18 L210 0 L120 18 Z" fill="url(#jetBody)" stroke="#3fe0d0" strokeOpacity="0.5" />
        <path d="M-40 -6 L-140 -90 L-30 -30 Z" fill="#16222c" stroke="#3fe0d0" strokeOpacity="0.35" />
        <path d="M-40 6 L-140 90 L-30 30 Z" fill="#16222c" stroke="#3fe0d0" strokeOpacity="0.35" />
        <path d="M-150 0 L-190 0" stroke="#3fe0d0" strokeOpacity="0.7" strokeWidth="2" />
        <circle cx="90" cy="-6" r="9" fill="#9ff3ea" opacity="0.8" />
      </g>
    </svg>
  );
}
