import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ContactPanel from "@/components/ContactPanel";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach Aadi Shah: email, GitHub, and a message form.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-14 sm:px-8">
      <Reveal>
        <p className="mono">Contact</p>
        <h1 className="display h1 mt-4 max-w-[13ch]">
          Got something <span className="accent">real</span> to build?
        </h1>
        <p className="lede mt-6">
          Email is fastest and it lands in my inbox directly. The form below composes one in your own mail app, so
          nothing is stored on the way.
        </p>
      </Reveal>

      <div className="mt-14">
        <ContactPanel email={contact.email} />
      </div>

      <div className="mt-16 grid gap-4 border-t border-[color:var(--hair)] pt-8 sm:grid-cols-3">
        <div>
          <p className="mono">Email</p>
          <a href={`mailto:${contact.email}`} className="mt-2 block underline-grow text-[15px]">
            {contact.email}
          </a>
        </div>
        <div>
          <p className="mono">GitHub</p>
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-2 block underline-grow text-[15px]"
          >
            github.com/AAdIprog ↗
          </a>
        </div>
        <div>
          <p className="mono">LinkedIn</p>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-2 block underline-grow text-[15px]"
          >
            linkedin.com/in/aadishah- ↗
          </a>
        </div>
      </div>
    </div>
  );
}
