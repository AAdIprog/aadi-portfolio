"use client";

import { useRef, useState } from "react";

/**
 * The current photo goes here. Save the file as `public/portraits/now.jpg`
 * and change the line below to "/portraits/now.jpg". Nothing else to touch.
 * While it is null the frame shows the childhood photo and an empty hover state.
 */
const NOW_PHOTO: string | null = null;

const THEN_PHOTO = "/portraits/then.jpg";

export default function PortraitSwap() {
  const [now, setNow] = useState(false);
  const lastPointer = useRef("mouse");
  const hasNow = NOW_PHOTO !== null;

  return (
    <figure className="portrait">
      <button
        type="button"
        className={`portrait-frame ${now ? "is-now" : ""}`}
        aria-label={
          hasNow
            ? "Aadi as a child. Hover, tap or focus to see him now."
            : "Aadi as a child, in front of a Christmas tree."
        }
        onPointerDown={(e) => {
          lastPointer.current = e.pointerType;
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setNow(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setNow(false);
        }}
        onFocus={() => setNow(true)}
        onBlur={() => setNow(false)}
        onClick={() => {
          if (lastPointer.current !== "mouse") setNow((v) => !v);
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="portrait-layer portrait-then"
          src={THEN_PHOTO}
          alt="Aadi as a child, standing in front of a Christmas tree"
          decoding="async"
        />
        <span className="portrait-layer portrait-now">
          {hasNow ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={NOW_PHOTO} alt="" decoding="async" />
          ) : null}
        </span>
      </button>
      {hasNow ? <figcaption className="mono">then / now</figcaption> : null}
    </figure>
  );
}
