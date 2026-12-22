"use client";

import { useEffect, useRef, useState } from "react";

export type PillOption = { id: string; label: string };

/** Segmented control whose indicator glides between options. */
export default function Pills({
  options,
  value,
  onChange,
  label,
}: {
  options: PillOption[];
  value: string;
  onChange: (id: string) => void;
  label: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{ x: number; w: number }>({ x: 0, w: 0 });

  useEffect(() => {
    const el = wrap.current?.querySelector<HTMLButtonElement>(`[data-id="${value}"]`);
    if (!el) return;
    const parent = wrap.current!.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setStyle({ x: r.left - parent.left, w: r.width });
  }, [value, options.length]);

  return (
    <div className="pills" ref={wrap} role="tablist" aria-label={label}>
      <span className="pills__glide" style={{ width: style.w, transform: `translateX(${style.x}px)` }} aria-hidden="true" />
      {options.map((o) => (
        <button
          key={o.id}
          data-id={o.id}
          role="tab"
          type="button"
          aria-selected={value === o.id}
          onClick={() => onChange(o.id)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
