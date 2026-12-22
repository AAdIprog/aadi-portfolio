"use client";

import { useRef } from "react";

/**
 * The hero wordmark. Each letter reacts to the pointer by proximity: it lifts
 * and tilts slightly, then settles. Cheap (transform only), and it makes the
 * name feel like an object rather than text.
 */
export default function HeroName({ first, last }: { first: string; last: string }) {
  const wrap = useRef<HTMLHeadingElement>(null);

  function onMove(e: React.PointerEvent) {
    const el = wrap.current;
    if (!el) return;
    const letters = el.querySelectorAll<HTMLSpanElement>("[data-letter]");
    letters.forEach((l) => {
      const r = l.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const d = Math.hypot(e.clientX - cx, e.clientY - cy);
      const reach = 220;
      const p = Math.max(0, 1 - d / reach);
      l.style.transform = `translateY(${-14 * p}px) rotate(${(e.clientX - cx) * 0.012 * p}deg)`;
      l.style.color = p > 0.55 ? "var(--signal)" : "";
    });
  }

  function reset() {
    const el = wrap.current;
    if (!el) return;
    el.querySelectorAll<HTMLSpanElement>("[data-letter]").forEach((l) => {
      l.style.transform = "";
      l.style.color = "";
    });
  }

  const word = (text: string, offset: number) =>
    text.split("").map((ch, i) => (
      <span key={`${ch}-${i}`} data-letter className="hero-letter" style={{ transitionDelay: `${(offset + i) * 12}ms` }}>
        {ch}
      </span>
    ));

  return (
    <h1
      ref={wrap}
      className="hero-name display"
      onPointerMove={onMove}
      onPointerLeave={reset}
      aria-label={`${first} ${last}`}
    >
      <span className="hero-line" aria-hidden="true">
        {word(first, 0)}
      </span>
      <span className="hero-line" aria-hidden="true">
        {word(last, first.length)}
        <span className="hero-pip" aria-hidden="true" />
      </span>
    </h1>
  );
}
