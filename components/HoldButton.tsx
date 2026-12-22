"use client";

import { useEffect, useRef, useState } from "react";

const HOLD_MS = 900;

/**
 * Hold-to-confirm primary action. Press and keep holding: the fill sweeps
 * across, and only when it completes does the action fire. Letting go early
 * resets it. Keyboard users get a plain click.
 */
export default function HoldButton({
  label,
  holdLabel = "Hold to open mail",
  onConfirm,
}: {
  label: string;
  holdLabel?: string;
  onConfirm: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const raf = useRef<number | null>(null);
  const started = useRef<number>(0);

  useEffect(() => {
    if (!holding) return;
    const tick = () => {
      const p = Math.min(1, (performance.now() - started.current) / HOLD_MS);
      setProgress(p);
      if (p >= 1) {
        setHolding(false);
        setProgress(0);
        onConfirm();
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [holding, onConfirm]);

  function down() {
    started.current = performance.now();
    setHolding(true);
  }

  function up() {
    setHolding(false);
    setProgress(0);
  }

  return (
    <button
      type="button"
      className="hold press"
      onPointerDown={down}
      onPointerUp={up}
      onPointerLeave={up}
      onPointerCancel={up}
      onClick={(e) => {
        // keyboard activation has no hold, so treat a click without pointer as a confirm
        if (e.detail === 0) onConfirm();
      }}
      aria-label={`${label}. Press and hold for a moment, or press Enter, to open your mail app.`}
    >
      <span
        className="hold__fill"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <span className="hold__label">{holding ? holdLabel : label}</span>
      <span aria-hidden="true" className="mono" style={{ color: "inherit", opacity: 0.7 }}>
        {holding ? `${Math.round(progress * 100)}%` : "↗"}
      </span>
    </button>
  );
}
