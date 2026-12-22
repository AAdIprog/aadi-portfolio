"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const routes = [
  { href: "/", label: "Runway", code: "00" },
  { href: "/about", label: "Pilot", code: "01" },
  { href: "/projects", label: "Missions", code: "02" },
  { href: "/open-source", label: "Squadron", code: "03" },
  { href: "/stack", label: "Cockpit", code: "04" },
  { href: "/contact", label: "Tower", code: "05" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [clock, setClock] = useState("--:--");

  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const current = routes.find((r) => (r.href === "/" ? pathname === "/" : pathname.startsWith(r.href)));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-line bg-[color:var(--bg)] backdrop-blur-md">
        <div className="mx-auto flex max-w-shell items-center gap-4 px-5 py-3 sm:px-8">
          <Link href="/" className="flex items-baseline gap-2" aria-label="Aadi Shah, home">
            <span className="font-display text-[15px] font-bold uppercase tracking-[0.18em] text-ink">Aadi Shah</span>
            <span className="label label-accent hidden sm:inline">EDDIE</span>
          </Link>

          <nav aria-label="Primary" className="ml-auto hidden md:block">
            <ul className="flex items-center gap-1">
              {routes.map((r) => {
                const active = current?.href === r.href;
                return (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      aria-current={active ? "page" : undefined}
                      className={`group flex items-center gap-2 border px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors ${
                        active
                          ? "border-accent/60 text-accent"
                          : "border-transparent text-dim hover:border-line hover:text-ink"
                      }`}
                    >
                      <span className="opacity-60">{r.code}</span>
                      {r.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-3 md:ml-0">
            <span className="label hidden lg:inline">{clock} IST</span>
            <Link href="/contact" className="btn hidden md:inline-flex">Open a channel</Link>
            <button
              type="button"
              className="btn md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Primary mobile" className="border-t border-line md:hidden">
            <ul className="mx-auto max-w-shell px-5 py-2">
              {routes.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="flex items-center justify-between border-b border-line py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-dim"
                  >
                    <span>{r.label}</span>
                    <span className="text-accent">{r.code}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[color:var(--accent)]/40 to-transparent" />
    </header>
  );
}
