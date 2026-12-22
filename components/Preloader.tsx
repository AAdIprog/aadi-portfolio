"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The intro: a runway, a jet that spools up as the page loads, then a takeoff
 * and a loop that hands over to the hero.
 *
 * It is deliberately fragile-free: no images, no libraries, one SVG path and a
 * transform per frame. Everything is decided before the first paint by the boot
 * script in layout.tsx, which adds `intro-on` only when JS is available, motion
 * is welcome and the intro has not played this session. No class, no overlay.
 */

const KEY = "as-intro";
const RUN = 550; // spool-up along the runway
const LATCH = 250; // final 10% of the counter, once the page is ready
const CLIMB = 380; // rotate and leave the ground
const LOOP = 850; // the loop itself
const EXIT = 350; // climb out, overlay fading
const FADE0 = RUN + LATCH + CLIMB + LOOP;
const FADE1 = FADE0 + 500;
const LAMPS = 24;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function Preloader() {
  const [live, setLive] = useState(true);
  const [gone, setGone] = useState(false);

  const shell = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const hud = useRef<HTMLDivElement>(null);
  const sun = useRef<HTMLDivElement>(null);
  const runway = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLDivElement>(null);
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

      // spool-up freezes just short of the end until the page is actually ready
      const travel = Math.pow(clamp01(Math.min(ms, RUN) / RUN), 1.4);
      const latch = clamp01((ms - RUN) / LATCH);
      const prog = ms < RUN ? travel * 0.9 : 0.9 + latch * 0.1;

      const runY = h * 0.8;
      const R = Math.min(190, h * 0.21, w * 0.3);
      const PHI0 = (28 * Math.PI) / 180;
      const exitX = w * 0.6;
      const exitY = h * 0.6;
      const cx = exitX - R * Math.sin(PHI0);
      const cy = exitY - R * Math.cos(PHI0);

      let x = w * 0.16 + travel * (w * 0.4);
      let y = runY;
      let rot = 0;
      let label = "Runway";

      if (ms > RUN + LATCH && ms <= RUN + LATCH + CLIMB) {
        const e = easeInOut(clamp01((ms - RUN - LATCH) / CLIMB));
        x = w * 0.56 + e * (w * 0.04);
        y = runY - e * (h * 0.2);
        rot = -28 * e;
        label = "Rotate";
      } else if (ms > RUN + LATCH + CLIMB && ms <= RUN + LATCH + CLIMB + LOOP) {
        const t = clamp01((ms - RUN - LATCH - CLIMB) / LOOP);
        const phi = PHI0 + t * Math.PI * 2;
        x = cx + R * Math.sin(phi);
        y = cy + R * Math.cos(phi);
        rot = -phi * (180 / Math.PI);
        label = "Loop";
      } else if (ms > RUN + LATCH + CLIMB + LOOP) {
        const t = clamp01((ms - RUN - LATCH - CLIMB - LOOP) / EXIT);
        x = exitX + t * (w * 0.6);
        y = exitY - t * (h * 0.34);
        rot = -28 - t * 8;
        label = "Climb";
      }

      if (plane.current) {
        plane.current.style.width = `${Math.max(150, Math.min(380, w * 0.24))}px`;
        plane.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${rot}deg)`;
      }
      if (count.current) count.current.textContent = String(Math.round(prog * 100)).padStart(2, "0");
      if (phase.current) phase.current.textContent = label;

      const lit = Math.round(prog * LAMPS);
      if (lamps.current) {
        const nodes = lamps.current.children;
        for (let i = 0; i < nodes.length; i++) {
          nodes[i].classList.toggle("is-lit", i < lit);
        }
      }

      // the ground drops away as the wheels leave it
      const ground = 1 - clamp01((ms - RUN - LATCH - CLIMB) / (LOOP * 0.7));
      if (runway.current) runway.current.style.opacity = String(ground);
      if (lamps.current) lamps.current.style.opacity = String(ground);

      const out = Math.max(clamp01((ms - FADE0) / (FADE1 - FADE0)), skipAt < 0 ? 0 : clamp01((performance.now() - skipAt) / 220));
      if (shell.current) shell.current.style.opacity = String(1 - out);
      if (stage.current) stage.current.style.transform = `scale(${1 + out * 0.05})`;
      if (hud.current) hud.current.style.opacity = String(1 - out);
      if (sun.current) sun.current.style.opacity = String(0.7 + 0.25 * out);

      if (out >= 1) finish();
    };

    const frame = (now: number) => {
      const dt = now - last;
      last = now;
      if (clock < RUN) {
        // hold the last sliver of the spool-up until the document is ready
        clock = !ready && clock + dt >= RUN ? RUN * 0.999 : Math.min(RUN, clock + dt);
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
    <div
      className="intro"
      ref={shell}
      aria-hidden="true"
      onPointerDown={() => skip.current()}
    >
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
              style={{ left: `${2 + (i / (LAMPS - 1)) * 96}%`, top: i % 2 ? "84%" : "74%" }}
            />
          ))}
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
          <div>
            <div className="mono">Boarding</div>
            <div className="intro__count" ref={count}>
              00
            </div>
          </div>
          <button type="button" className="intro__skip" tabIndex={-1} onClick={() => skip.current()}>
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
