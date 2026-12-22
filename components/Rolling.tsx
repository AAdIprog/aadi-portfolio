"use client";

import { useEffect, useRef, useState } from "react";

/** A number that rolls up into place the first time it is on screen. */
export default function Rolling({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (setShown(true), io.disconnect())),
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className={`roll ${shown ? "is-in" : ""} ${className}`}>
      <span>{value}</span>
    </span>
  );
}
