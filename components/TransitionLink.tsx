"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

/**
 * Route change wrapped in the View Transitions API where the browser supports
 * it, so the thumbnail and the case-study header are one shared element
 * instead of two unrelated page loads. Falls back to a normal push.
 */
export default function TransitionLink({ href, children, className, ...rest }: Props) {
  const router = useRouter();

  return (
    <Link
      href={href}
      className={className}
      {...rest}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        const doc = document as Document & {
          startViewTransition?: (cb: () => void) => unknown;
        };
        if (typeof doc.startViewTransition === "function") {
          e.preventDefault();
          doc.startViewTransition(() => router.push(href));
        }
      }}
    >
      {children}
    </Link>
  );
}
