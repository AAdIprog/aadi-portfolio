import Link from "next/link";
import { contact, profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[color:var(--hair)]">
      <div className="overflow-hidden border-b border-[color:var(--hair)] py-5">
        <div className="marquee flex w-max gap-10 whitespace-nowrap">
          {[0, 1].map((k) => (
            <span key={k} className="flex gap-10">
              {["Available for work", "Pune, India", "Frontend and full stack", "Open source", "Kachmo Studio"].map(
                (t) => (
                  <span key={t} className="mono !text-[color:var(--ink-70)]">
                    {t} <span className="accent">✳</span>
                  </span>
                )
              )}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-shell px-5 pb-10 pt-14 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <p className="display h2 max-w-[14ch]">
            Let&apos;s build something <span className="accent">worth</span> showing.
          </p>
          <div className="flex flex-col gap-3">
            <a href={`mailto:${contact.email}`} className="underline-grow text-[17px]">
              {contact.email}
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer noopener" className="underline-grow mono">
              github.com/AAdIprog ↗
            </a>
            <Link href="/contact" className="underline-grow mono">
              Contact page
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-baseline justify-between gap-4 border-t border-[color:var(--hair)] pt-6">
          <p className="mono">© {new Date().getFullYear()} {profile.name}</p>
          <p className="mono">Built in Pune. No template.</p>
          <a href="#top" className="mono underline-grow">
            Back to top ↑
          </a>
        </div>
      </div>

      <style>{`
        .marquee { animation: slide 28s linear infinite; }
        @keyframes slide { to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .marquee { animation: none; } }
      `}</style>
    </footer>
  );
}
