"use client";

import HoldButton from "./HoldButton";
import ContactForm from "./ContactForm";

export default function ContactPanel({ email }: { email: string }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div>
        <HoldButton
          label="Open my inbox"
          holdLabel="Keep holding…"
          onConfirm={() => {
            window.location.href = `mailto:${email}`;
          }}
        />
        <p className="mono mt-4">Hold for a moment, or press Enter.</p>
      </div>
      <ContactForm email={email} />
    </div>
  );
}
