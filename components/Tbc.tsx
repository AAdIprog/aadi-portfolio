import { TBC } from "@/lib/content";

/** Renders a fact, or a visible "to confirm" marker when the fact is still TBC. */
export default function Tbc({ value }: { value: string }) {
  if (value === TBC) {
    return (
      <span className="tbc-flag" title="Not confirmed yet — placeholder, not a guess">
        to confirm
      </span>
    );
  }
  return <>{value}</>;
}
