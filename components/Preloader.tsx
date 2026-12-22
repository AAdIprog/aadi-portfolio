"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The intro: a short runway lights up lamp by lamp, a bar under it fills, and a
 * jet flies one unbroken line — in from off-screen left, level over the runway,
 * up in a sweep, one full loop at the top, then out to the right and through the
 * sun, where the hero's own sun takes over. It never stops anywhere: the path is
 * walked by arc length at a constant speed, so the loop is flown, not posed.
 *
 * No images, no libraries, one SVG path and a transform per frame. Everything is
 * decided before the first paint by the boot script in layout.tsx, which adds
 * `intro-on` only when JS is available, motion is welcome and the intro has not
 * played this session. No class, no overlay.
 */

const KEY = "as-intro";
const FLIGHT = 2800; // the whole line, constant speed, no hold anywhere
const FADE = 360; // the overlay comes off while the jet is still moving
const LAMPS = 12;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

// The speed profile: a ground roll that builds, then a steady flight speed that
// carries through the climb and the loop. Monotonic, so it never stalls, and it
// reaches cruise speed as the jet leaves the runway.
const T1 = 0.28; // end of the ground roll
const T2 = 0.94; // start of the settle in front of the sun
const pathAt = (t: number) => {
  if (t < T1) return 0.3982 * t + 1.3205 * t * t; // building speed down the runway
  if (t < T2) return 0.215 + 1.1377 * (t - T1); // cruise through climb and loop
  const u = (t - T2) / (1 - T2); // settle: decelerates to rest, no jolt
  return 0.966 + 0.0683 * (u - (u * u) / 2);
};

type Path = { xs: number[]; ys: number[]; cum: number[]; ang: number[]; total: number; sRoll: number; sClimb: number; sLoop: number };

/** The flight line, sampled once per viewport: entry, loop, run-out past the sun. */
function buildPath(w: number, h: number, restX: number, restY: number): Path {
  const flightY = restY;
  const R = Math.min(130, h * 0.16, w * 0.24);
  const loopX = restX - Math.min(w * 0.18, 240);
  const cx = loopX;
  const cy = flightY - R;

  // the ground roll: level along the runway centreline, in from off-screen left
  const runY = h * 0.8;
  const startX = -w * 0.14;
  const rotX = w * 0.58; // the runway's end, where the nose comes up

  const xs: number[] = [];
  const ys: number[] = [];
  const N0 = 48;
  for (let i = 0; i <= N0; i++) {
    const t = i / N0;
    xs.push(startX + (rotX - startX) * t);
    ys.push(runY);
  }
  // the climb out: an S that leaves the runway flat and arrives at the loop flat
  const N1 = 96;
  for (let i = 1; i <= N1; i++) {
    const t = i / N1;
    const ss = t * t * (3 - 2 * t);
    xs.push(rotX + (loopX - rotX) * t);
    ys.push(runY + (flightY - runY) * ss);
  }
  // the loop: one full turn, flown at the same speed as the rest of the line
  const N2 = 96;
  for (let i = 1; i <= N2; i++) {
    const th = (i / N2) * Math.PI * 2;
    xs.push(cx + R * Math.sin(th));
    ys.push(cy + R * Math.cos(th));
  }
  // across and into the resting spot in front of the sun, where it stays
  const N3 = 40;
  for (let i = 1; i <= N3; i++) {
    const t = i / N3;
    xs.push(loopX + (restX - loopX) * t);
    ys.push(flightY);
  }

  // cumulative length, and a heading that stays continuous through the turn
  const cum: number[] = [0];
  const ang: number[] = [0];
  let prev = 0;
  for (let i = 1; i < xs.length; i++) {
    const dx = xs[i] - xs[i - 1];
    const dy = ys[i] - ys[i - 1];
    cum.push(cum[i - 1] + Math.hypot(dx, dy));
    let a = Math.atan2(dy, dx);
    if (i > 1) {
      while (a - prev > Math.PI) a -= Math.PI * 2;
      while (a - prev < -Math.PI) a += Math.PI * 2;
    }
    ang.push(a);
    prev = a;
  }
  const total = cum[cum.length - 1];
  // segment boundaries as path fractions, so the HUD label follows the flight
  const iClimb = N0;
  const iLoop = N0 + N1;
  const iEnd = N0 + N1 + N2;
  return { xs, ys, cum, ang, total, sRoll: cum[iClimb] / total, sClimb: cum[iLoop] / total, sLoop: cum[iEnd] / total };
}

function sample(p: Path, s: number) {
  const target = clamp01(s) * p.total;
  let lo = 0;
  let hi = p.cum.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (p.cum[mid] <= target) lo = mid;
    else hi = mid;
  }
  const span = p.cum[hi] - p.cum[lo] || 1;
  const f = (target - p.cum[lo]) / span;
  return {
    x: p.xs[lo] + (p.xs[hi] - p.xs[lo]) * f,
    y: p.ys[lo] + (p.ys[hi] - p.ys[lo]) * f,
    ang: p.ang[lo] + (p.ang[hi] - p.ang[lo]) * f,
  };
}

export default function Preloader() {
  const [live, setLive] = useState(true);
  const [gone, setGone] = useState(false);

  const shell = useRef<HTMLDivElement>(null);
  const hud = useRef<HTMLDivElement>(null);
  const sun = useRef<HTMLDivElement>(null);
  const runway = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const barFill = useRef<HTMLSpanElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const phase = useRef<HTMLSpanElement>(null);
  const lamps = useRef<HTMLDivElement>(null);
  const path = useRef<{ key: string; value: Path } | null>(null);
  const skip = useRef<() => void>(() => {});

  useEffect(() => {
    const root = document.documentElement;
    const armed = root.classList.contains("intro-on");
    if (!armed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("intro-on");
      setLive(false);
      return;
    }

    let clock = 0;
    let last = performance.now();
    let raf = 0;
    let finished = false;
    let skipAt = -1;

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* private mode: the intro simply plays again next time */
      }
      root.classList.remove("intro-on");
      setGone(true);
    };

    skip.current = () => {
      if (skipAt < 0) skipAt = performance.now();
    };
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") skip.current();
    }
    window.addEventListener("keydown", onKey);

    const render = (ms: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      // where the jet comes to rest: the hero's own parked jet in front of the
      // sun, measured not guessed, so the hand-off cannot move it
      const restEl = document.querySelector<HTMLElement>(".sky__jet") ?? sun.current;
      let restX = w * 0.84;
      let restY = h * 0.32;
      if (restEl) {
        const r = restEl.getBoundingClientRect();
        restX = r.left + r.width / 2;
        restY = r.top + r.height / 2;
      }
      const key = `${w}x${h}`;
      if (!path.current || path.current.key !== key) {
        path.current = { key, value: buildPath(w, h, restX, restY) };
      }
      const p = path.current.value;

      const s = clamp01(pathAt(clamp01(ms / FLIGHT)));
      const pos = sample(p, s);

      // the overlay comes off only once the jet has settled in front of the sun,
      // and the parked hero jet is already in exactly that spot
      const out = Math.max(
        clamp01((ms - FLIGHT) / FADE),
        skipAt < 0 ? 0 : clamp01((performance.now() - skipAt) / 220),
      );

      if (plane.current) {
        plane.current.style.width = `${Math.round(Math.min(108, Math.max(56, w * 0.072)))}px`;
        plane.current.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%) rotate(${(pos.ang * 180) / Math.PI}deg)`;
      }

      const barP = s;
      if (barFill.current) barFill.current.style.width = `${barP * 100}%`;
      if (count.current) count.current.textContent = `${String(Math.round(barP * 100)).padStart(2, "0")}%`;
      if (phase.current) {
        phase.current.textContent =
          s < p.sRoll ? "Roll" : s < p.sClimb ? "Climb" : s < p.sLoop ? "Loop" : "Final";
      }

      const lit = Math.round(clamp01(barP / 0.5) * LAMPS);
      if (lamps.current) {
        const nodes = lamps.current.children;
        for (let i = 0; i < nodes.length; i++) nodes[i].classList.toggle("is-lit", i < lit);
      }

      // the ground falls away as the jet climbs, so it is never cut off mid-air
      const ground = clamp01((pos.y - h * 0.42) / (h * 0.34));
      if (runway.current) runway.current.style.opacity = String(ground);
      if (lamps.current) lamps.current.style.opacity = String(ground);
      if (bar.current) bar.current.style.opacity = String(ground);

      if (shell.current) shell.current.style.opacity = String(1 - out);
      if (hud.current) hud.current.style.opacity = String(1 - out);
      if (sun.current) sun.current.style.opacity = String(0.7 + 0.25 * out);

      if (out >= 1) finish();
    };

    const frame = (now: number) => {
      const dt = now - last;
      last = now;
      clock += dt;
      render(clock);
      if (!finished) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!live || gone) return null;

  return (
    <div className="intro" ref={shell} aria-hidden="true" onPointerDown={() => skip.current()}>
      <div className="intro__stage">
        <div className="intro__sun" ref={sun} />
        <div className="intro__runway" ref={runway}>
          <span className="intro__centre" />
        </div>
        <div className="intro__lamps" ref={lamps}>
          {Array.from({ length: LAMPS }, (_, i) => (
            <span
              key={i}
              className="intro__lamp"
              style={{ left: `${4 + (i / (LAMPS - 1)) * 92}%`, top: i % 2 ? "76%" : "22%" }}
            />
          ))}
        </div>
        <div className="intro__bar" ref={bar}>
          <span className="intro__barfill" ref={barFill} />
        </div>

        <div className="intro__plane" ref={plane}>
          <svg viewBox="0 0 300 122" width="100%" role="presentation">
            <path
              d="M297 64 L262 56 L222 52 L210 46 L192 38 L170 38 L160 46 L120 50 L88 52 L74 14 L58 12 L44 50 L34 56 L28 64 L34 72 L56 76 L150 76 L232 72 Z"
              fill="#fff4e3"
            />
            <path d="M150 74 L44 108 L104 74 Z" fill="#fff4e3" />
            <path d="M46 74 L26 86 L50 78 Z" fill="#fff4e3" />
            <path d="M28 58 L2 64 L28 70 Z" fill="#ff7a2f" />
          </svg>
        </div>
      </div>

      <div className="intro__hud" ref={hud}>
        <div className="intro__row">
          <span className="mono">Preflight · Aadi Shah</span>
          <span className="mono" ref={phase}>
            Climb
          </span>
        </div>
        <div className="intro__row">
          <span className="mono intro__pct" ref={count}>
            00%
          </span>
          <button type="button" className="intro__skip" tabIndex={-1} onClick={() => skip.current()}>
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
