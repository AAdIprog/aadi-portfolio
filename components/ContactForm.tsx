"use client";

import { useState, type FormEvent } from "react";

type State = { kind: "idle" | "error" | "sent"; message?: string };

export default function ContactForm({ email }: { email: string }) {
  const [state, setState] = useState<State>({ kind: "idle" });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (name.length < 2) return setState({ kind: "error", message: "Add a name I can reply to." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(from)) return setState({ kind: "error", message: "That email address looks incomplete." });
    if (message.length < 10) return setState({ kind: "error", message: "Give me a sentence or two to work with." });

    const subject = encodeURIComponent(`Signal from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${from}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setState({ kind: "sent", message: "Opening your mail app with the message filled in. Nothing was sent by this page." });
    form.reset();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mono">Name</span>
          <input
            name="name"
            required
            className="mt-2 w-full rounded-lg bg-[color:var(--paper-2)] px-3 py-3 text-[15px] outline-none placeholder:text-[color:var(--ink-45)]"
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="mono">Email</span>
          <input
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-lg bg-[color:var(--paper-2)] px-3 py-3 text-[15px] outline-none placeholder:text-[color:var(--ink-45)]"
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label className="mt-4 block">
        <span className="mono">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          className="mt-2 w-full resize-y rounded-lg bg-[color:var(--paper-2)] px-3 py-3 text-[15px] outline-none placeholder:text-[color:var(--ink-45)]"
          placeholder="What are we building?"
        />
      </label>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button type="submit" className="sweep press">Transmit</button>
        <p aria-live="polite" className={`text-[12px] ${state.kind === "error" ? "text-[color:var(--signal)]" : "text-[color:var(--ink-45)]"}`}>
          {state.message ?? "No tracking, no CRM. This opens your mail app."}
        </p>
      </div>
    </form>
  );
}
