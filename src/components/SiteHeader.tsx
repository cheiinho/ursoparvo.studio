"use client";

import { useEffect, useRef, useState } from "react";

type HeaderState = "top" | "shown" | "hidden";

/**
 * Fixed header that never sits on top of what is being read.
 *
 * At the top of the page it is transparent. Scrolling down hides it, and
 * scrolling up brings it back on an opaque surface, so text and focused
 * controls are never covered by the logo or the nav (WCAG 2.4.11). It also
 * comes back whenever focus moves into it.
 */
export default function SiteHeader({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<HeaderState>("top");
  const lastY = useRef(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY.current;
      lastY.current = y;
      if (y < 8) {
        setState("top");
      } else if (delta > 4) {
        setState("hidden");
      } else if (delta < -4) {
        setState("shown");
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    lastY.current = window.scrollY;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      className="site-header"
      data-state={state}
      onFocusCapture={() => {
        if (state === "hidden") setState("shown");
      }}
    >
      {children}
    </header>
  );
}
