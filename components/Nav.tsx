"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const routes = [
  { href: "/projects", label: "Work", meta: "Mission logs" },
  { href: "/open-source", label: "Open source", meta: "Squadron ops" },
  { href: "/stack", label: "Stack", meta: "Cockpit panel" },
  { href: "/about", label: "About", meta: "Pilot dossier" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[color:var(--paper)]/85 backdrop-blur-[6px]">
      <div className="mx-auto flex max-w-shell items-baseline justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="nav-item">
          <span className="font-display text-[17px] uppercase tracking-[0.06em]">Aadi Shah</span>
          <em>Call sign · Eddie</em>
        </Link>

        <nav aria-label="Primary" className="hidden items-baseline gap-7 sm:flex">
          {routes.map((r) => {
            const active = pathname === r.href || pathname.startsWith(`${r.href}/`);
            return (
              <Link
                key={r.href}
                href={r.href}
                aria-current={active ? "page" : undefined}
                className={`nav-item press ${active ? "text-[color:var(--signal)]" : "text-[color:var(--ink)]"}`}
              >
                <span className="text-[13px] tracking-[-0.01em]">{r.label}</span>
                <em>{r.meta}</em>
              </Link>
            );
          })}
          <Link href="/contact" className="nav-item press text-[color:var(--ink)]">
            <span className="text-[13px] tracking-[-0.01em]">Contact</span>
            <em>Radio tower</em>
          </Link>
        </nav>

        <button
          type="button"
          className="mono press sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          style={{ background: "none", border: 0, cursor: "pointer", color: "inherit" }}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="menu mx-5 mb-4 rounded-2xl bg-[color:var(--paper-2)] p-2 sm:hidden">
          {[...routes, { href: "/contact", label: "Contact" }].map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="flex items-baseline justify-between px-3 py-3 text-[17px] tracking-[-0.01em]"
            >
              {r.label}
              <span className="mono">↗</span>
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
