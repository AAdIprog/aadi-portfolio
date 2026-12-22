import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import StackPanel from "@/components/StackPanel";
import { stackGroups } from "@/lib/content";

export const metadata: Metadata = {
  title: "Stack",
  description: "The tools Aadi Shah actually reaches for, with no invented percentages.",
};

export default function StackPage() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-14 sm:px-8">
      <Reveal>
        <p className="mono">Stack</p>
        <h1 className="display h1 mt-4 max-w-[13ch]">
          The tools I <span className="accent">reach</span> for.
        </h1>
        <p className="lede mt-6">
          Flip a switch to see it light up. No percentage bars, because a number out of a hundred would be invented.
        </p>
      </Reveal>
      <Reveal delay={70}>
        <StackPanel groups={stackGroups} />
      </Reveal>
    </div>
  );
}
