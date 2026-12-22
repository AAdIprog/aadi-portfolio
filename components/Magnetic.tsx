"use client";

import { useRef, type ReactNode } from "react";

/**
 * Magnetic hover: the element drifts toward the cursor while it is near,
 * and snaps back on leave. Strength is deliberately small — 6px at the edge.
 */
export default function Magnetic({
  children,
  strength = 6,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  function move(e: React.PointerEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    el.style.setProperty("--mx", `${Math.max(-1, Math.min(1, dx)) * strength}px`);
    el.style.setProperty("--my", `${Math.max(-1, Math.min(1, dy)) * strength}px`);
  }

  function reset() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--mx", "0px");
    el.style.setProperty("--my", "0px");
  }

  return (
    <span
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      className={`magnetic inline-block ${className}`}
    >
      {children}
    </span>
  );
}
