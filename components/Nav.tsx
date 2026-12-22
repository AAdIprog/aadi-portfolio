"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const routes = [
  { href: "/projects", label: "Work" },
  { href: "/open-source", label: "Open source" },
  { href: "/stack", label: "Stack" },
  { href: "/about", label: "About" },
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
        <Link href="/" className="text-[15px] font-semibold tracking-[-0.02em]">
          Aadi Shah
          <span className="accent">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-baseline gap-7 sm:flex">
          {routes.map((r) => {
            const active = pathname === r.href || pathname.startsWith(`${r.href}/`);
            return (
              <Link
                key={r.href}
                href={r.href}
                aria-current={active ? "page" : undefined}
                className={`mono underline-grow press ${active ? "!text-[color:var(--ink)]" : ""}`}
              >
                {r.label}
              </Link>
            );
          })}
          <Link href="/contact" className="mono underline-grow press">
            Contact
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
