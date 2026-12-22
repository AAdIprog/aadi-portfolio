"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The intro: a short runway that lights up lamp by lamp, a jet that flies in
 * from off-screen left and rolls along it while a bar underneath fills, then a
 * real takeoff, a loop in the sky, and a spiral that ends on the hero's sun.
 *
 * It is deliberately fragile-free: no images, no libraries, one SVG path and a
 * transform per frame. Everything is decided before the first paint by the boot
 * script in layout.tsx, which adds `intro-on` only when JS is available, motion
 * is welcome and the intro has not played this session. No class, no overlay.
 */

const KEY = "as-intro";
const ROLL = 700; // the jet comes in from the left and rolls down the runway
const LATCH = 200; // the last of the bar, once the page is actually ready
const CLIMB = 520; // rotate, leave the ground, climb out to the right
const LOOP = 780; // one turn in the sky, drifting onto the sun
const FADE = 420; // the overlay comes off after the jet has reached the sun
const T_ROT = ROLL + LATCH;
const T_LOOP = T_ROT + CLIMB;
const T_MERGE = T_LOOP + LOOP;
const FADE0 = T_MERGE;
const FADE1 = FADE0 + FADE;
const LAMPS = 12;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export default function Preloader() {
  const [live, setLive] = useState(true);
  const [gone, setGone] = useState(false);

  const shell = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const hud = useRef<HTMLDivElement>(null);
  const sun = useRef<HTMLDivElement>(null);
  const runway = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const barFill = useRef<HTMLSpanElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const phase = useRef<HTMLSpanElement>(null);
  const lamps = useRef<HTMLDivElement>(null);
  const skip = useRef<() => void>(() => {});

  useEffect(() => {
    const root = document.documentElement;
    const armed = root.classList.contains("intro-on");
    if (!armed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("intro-on");
      setLive(false);
      return;
    }

    let ready = document.readyState === "complete";
    const onLoad = () => {
      ready = true;
    };
    window.addEventListener("load", onLoad);

    let clock = 0;
    let last = performance.now();
    let raf = 0;
    let finished = false;
    let skipAt = -1;

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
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

      // the bar fills as the jet rolls; it holds at 90 until the page is ready
      // it is already moving when it enters frame, then keeps accelerating
      const rt = clamp01(Math.min(ms, ROLL) / ROLL);
      const travel = 0.3 * rt + 0.7 * Math.pow(rt, 1.7);
      const latch = clamp01((ms - ROLL) / LATCH);
      const prog = ms < ROLL ? travel * 0.9 : 0.9 + latch * 0.1;

      // a short runway, low in the frame, leaves the sky to the jet
      const rl = w * 0.06;
      const rr = w * 0.58;
      const rTop = h * 0.76;
      const ry = rTop + h * 0.08 * 0.42;

      const PHI0 = (32 * Math.PI) / 180;
      const climbX = w * 0.72;
      const climbY = h * 0.5;
      const R0 = Math.min(120, h * 0.14, w * 0.1);
      const cx0 = climbX - R0 * Math.sin(PHI0);
      const cy0 = climbY - R0 * Math.cos(PHI0);

      // where the jet has to end: the hero's own sun, measured rather than
      // guessed, so the overlay can come off without the light moving
      const sunEl = document.querySelector<HTMLElement>(".sky__sun") ?? sun.current;
      let sunX = w * 0.84;
      let sunY = h * 0.32;
      if (sunEl) {
        const r = sunEl.getBoundingClientRect();
        sunX = r.left + r.width / 2;
        sunY = r.top + r.height / 2;
      }

      let x = -w * 0.16 + travel * (rr - 0.02 * w + w * 0.16);
      let y = ry;
      let rot = 0;
      let scale = 1;
      let alpha = 1;
      let label = "Runway";

      if (ms > ROLL && ms <= T_ROT) {
        x = rr - 0.02 * w;
        y = ry;
        label = "Roll";
      } else if (ms > T_ROT && ms <= T_LOOP) {
        // a real departure: rotate first, then climb away in an arc
        const t = clamp01((ms - T_ROT) / CLIMB);
        const ax = easeOut(t);
        const ay = Math.pow(t, 1.45);
        x = rr - 0.02 * w + ax * (climbX - (rr - 0.02 * w));
        y = ry + ay * (climbY - ry);
        rot = -32 * easeInOut(clamp01(t / 0.55));
        label = "Rotate";
      } else if (ms > T_LOOP && ms <= T_MERGE) {
        // one turn in the sky, tightening, drifting onto the sun: it arrives
        // there and dissolves into the light instead of flying off and vanishing
        const t = clamp01((ms - T_LOOP) / LOOP);
        const phi = PHI0 + t * Math.PI * 2;
        const R = R0 * Math.pow(1 - t, 1.15);
        const drift = easeInOut(t);
        const cx = cx0 + (sunX - cx0) * drift;
        const cy = cy0 + (sunY - cy0) * drift;
        x = cx + R * Math.sin(phi);
        y = cy + R * Math.cos(phi);
        rot = -phi * (180 / Math.PI);
        const merge = clamp01((t - 0.6) / 0.4);
        scale = 1 - 0.6 * merge;
        alpha = 1 - merge;
        label = "Loop";
      } else if (ms > T_MERGE) {
        x = sunX;
        y = sunY;
        rot = -(PHI0 + Math.PI * 2) * (180 / Math.PI);
        scale = 0.4;
        alpha = 0;
        label = "Loop";
      }

      if (plane.current) {
        plane.current.style.width = `${Math.round(Math.min(130, Math.max(60, w * 0.078)))}px`;
        plane.current.style.opacity = String(alpha);
        plane.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${rot}deg) scale(${scale})`;
      }
      if (count.current) count.current.textContent = `${String(Math.round(prog * 100)).padStart(2, "0")}%`;
      if (phase.current) phase.current.textContent = label;
      if (barFill.current) barFill.current.style.width = `${prog * 100}%`;

      const lit = Math.round(prog * LAMPS);
      if (lamps.current) {
        const nodes = lamps.current.children;
        for (let i = 0; i < nodes.length; i++) {
          nodes[i].classList.toggle("is-lit", i < lit);
        }
      }

      // the ground drops away as the wheels leave it
      const ground = 1 - clamp01((ms - T_ROT) / (CLIMB + LOOP * 0.5));
      if (runway.current) runway.current.style.opacity = String(ground);
      if (lamps.current) lamps.current.style.opacity = String(ground);
      if (bar.current) bar.current.style.opacity = String(ground);

      const out = Math.max(
        clamp01((ms - FADE0) / (FADE1 - FADE0)),
        skipAt < 0 ? 0 : clamp01((performance.now() - skipAt) / 220),
      );
      if (shell.current) shell.current.style.opacity = String(1 - out);
      if (stage.current) stage.current.style.transform = "none";
      if (hud.current) hud.current.style.opacity = String(1 - out);
      if (sun.current) sun.current.style.opacity = String(0.7 + 0.25 * out);

      if (out >= 1) finish();
    };

    const frame = (now: number) => {
      const dt = now - last;
      last = now;
      if (clock < ROLL) {
        // hold the last sliver of the roll until the document is ready
        clock = !ready && clock + dt >= ROLL ? ROLL * 0.999 : Math.min(ROLL, clock + dt);
      } else {
        clock += dt;
      }
      render(clock);
      if (!finished) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!live || gone) return null;

  return (
    <div className="intro" ref={shell} aria-hidden="true" onPointerDown={() => skip.current()}>
      <div className="intro__stage" ref={stage}>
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
            Runway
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
