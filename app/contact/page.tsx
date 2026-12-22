import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Tbc from "@/components/Tbc";
import ContactForm from "@/components/ContactForm";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Radio tower",
  description: "How to reach Aadi Shah: email, GitHub, and a message form.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-32 sm:px-8">
      <Reveal>
        <p className="label label-accent">05 / Radio tower</p>
        <h1 className="headline mt-3 max-w-[16ch] text-ink">Open a channel</h1>
        <p className="lede mt-5">
          Email is the fastest way to reach me. The form below just composes one in your own mail app.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <Reveal>
          <div className="space-y-4">
            <a href={`mailto:${contact.email}`} className="panel corner relative block p-5 transition-colors hover:border-accent/50">
              <p className="label">Email</p>
              <p className="mt-2 font-display text-[22px] uppercase text-ink">{contact.email}</p>
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer noopener"
              className="panel corner relative block p-5 transition-colors hover:border-accent/50"
            >
              <p className="label">GitHub</p>
              <p className="mt-2 font-display text-[22px] uppercase text-ink">AAdIprog ↗</p>
            </a>
            <div className="panel relative p-5">
              <p className="label">Also</p>
              <p className="mt-2 flex flex-wrap items-center gap-3 text-[13px] text-dim">
                <span>LinkedIn <Tbc value={contact.linkedin} /></span>
                <span>Resume <Tbc value={contact.resume} /></span>
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <ContactForm email={contact.email} />
        </Reveal>
      </div>
    </div>
  );
}
