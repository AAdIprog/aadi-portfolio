import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import StackPanel from "@/components/StackPanel";
import { stackGroups } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cockpit panel",
  description: "The tools Aadi Shah actually reaches for, with no invented percentages.",
};

export default function StackPage() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-32 sm:px-8">
      <Reveal>
        <p className="label label-accent">04 / Cockpit panel</p>
        <h1 className="headline mt-3 max-w-[16ch] text-ink">The switches I actually use</h1>
        <p className="lede mt-5">
          Flip one to see it light up. No percentage bars, because a number out of a hundred would be a made-up
          number.
        </p>
      </Reveal>
      <Reveal delay={70}>
        <StackPanel groups={stackGroups} />
      </Reveal>
    </div>
  );
}
