"use client";

import { useEffect, useId, useRef } from "react";
import { GLOSSARY, type TermId } from "@/content/glossary";
import { useCaseText } from "./CaseText";

/** Space between the box and the edges of the screen, and between the word and the box. */
const EDGE = 16;
const GAP = 6;
/** Time to move the mouse from the word to the box before it closes. */
const LEAVE_MS = 200;

/**
 * A word with its meaning one hover, focus or touch away. The browser closes the box on
 * Escape and on a touch outside, and keeps only one open.
 */
export default function Term({ id, children }: { id: TermId; children: string }) {
  const { lang } = useCaseText();
  const boxId = useId();
  const word = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLSpanElement>(null);
  const leaving = useRef<number>(undefined);

  const isOpen = () => box.current?.matches(":popover-open") ?? false;

  /** Under the word, or over it when there is no room, and never past the edges. */
  const place = () => {
    if (!word.current || !box.current) return;
    const at = word.current.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = box.current;
    const { clientWidth, clientHeight } = document.documentElement;
    const left = Math.max(EDGE, Math.min(at.left, clientWidth - width - EDGE));
    const under = at.bottom + GAP;
    const top = under + height + EDGE > clientHeight && at.top - GAP - height > 0 ? at.top - GAP - height : under;
    box.current.style.left = `${left}px`;
    box.current.style.top = `${top}px`;
  };

  const stay = () => window.clearTimeout(leaving.current);

  const open = () => {
    stay();
    if (!box.current?.showPopover || isOpen()) return;
    box.current.showPopover();
  };

  const close = () => {
    stay();
    if (isOpen()) box.current?.hidePopover();
  };

  const leave = (event: React.PointerEvent) => {
    // A word reached with the keyboard keeps its box while it has the focus
    if (event.pointerType !== "mouse" || word.current?.matches(":focus-visible")) return;
    stay();
    leaving.current = window.setTimeout(close, LEAVE_MS);
  };

  useEffect(() => {
    const follow = () => {
      if (isOpen()) place();
    };
    window.addEventListener("scroll", follow, { passive: true, capture: true });
    window.addEventListener("resize", follow);
    return () => {
      window.clearTimeout(leaving.current);
      window.removeEventListener("scroll", follow, { capture: true });
      window.removeEventListener("resize", follow);
    };
  }, []);

  return (
    <>
      <button
        ref={word}
        type="button"
        className="term"
        popoverTarget={boxId}
        popoverTargetAction="show"
        aria-describedby={boxId}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") open();
        }}
        onPointerLeave={leave}
        onFocus={open}
        onBlur={close}
      >
        {children}
      </button>
      <span
        ref={box}
        id={boxId}
        popover="auto"
        role="tooltip"
        className="term__box"
        onPointerEnter={stay}
        onPointerLeave={leave}
        onToggle={place}
      >
        {GLOSSARY[id][lang]}
      </span>
    </>
  );
}
