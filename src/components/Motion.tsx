"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import { MOVES, WAIT } from "@/lib/motion";

/** Between pieces that come into view together, in milliseconds. */
const STEP = 70;

/**
 * Holds the pieces below the screen until the reader gets to them. The motion
 * itself is in motion.css and starts when the hold is lifted, so without this
 * script, or for whoever asks for less motion, everything is simply there.
 */
export default function Motion() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const release = (piece: HTMLElement, order: number) => {
      piece.style.setProperty("--motion-delay", `${order * STEP}ms`);
      delete piece.dataset.hold;
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, order) => {
            observer.unobserve(target);
            release(target as HTMLElement, order);
          });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    const held = Array.from(document.querySelectorAll<HTMLElement>(MOVES)).filter(
      (piece) => piece.getBoundingClientRect().top > window.innerHeight,
    );
    held.forEach((piece) => {
      piece.dataset.hold = WAIT;
      observer.observe(piece);
    });

    return () => {
      observer.disconnect();
      held.forEach((piece) => delete piece.dataset.hold);
    };
  }, [pathname]);

  return null;
}
