"use client";

import { useEffect, useRef, useState } from "react";

/** A search control that expands from a word into a field, and collapses on blur when empty. */
export default function ExpandingSearch({
  value,
  onChange,
  placeholder = "Filter",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  return (
    <div className={`search ${open || value ? "is-open" : ""}`}>
      <button
        type="button"
        className="mono press"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="project-filter"
        style={{ background: "none", border: 0, cursor: "pointer", color: "inherit" }}
      >
        {open || value ? "Filter" : "Search"} <span aria-hidden="true">⌕</span>
      </button>
      <input
        id="project-filter"
        ref={input}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => {
          if (!value) setOpen(false);
        }}
        aria-label="Filter projects by name"
      />
    </div>
  );
}
