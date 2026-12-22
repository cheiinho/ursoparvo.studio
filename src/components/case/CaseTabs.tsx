"use client";

import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { CaseItem } from "@/content/case";
import Icon from "./Icon";

type Props = {
  label: string;
  next: string;
  items: readonly CaseItem[];
  /** One per item, in the same order. */
  panels: readonly React.ReactNode[];
  /** Tabs inside a tab: one piece at a time, in a second row. */
  nested?: boolean;
};

/**
 * The parts of a case, one at a time. Every panel is in the page from the
 * start: a link to a section, or the browser's own search, opens the tab that
 * holds it.
 */
export default function CaseTabs({ label, next, items, panels, nested = false }: Props) {
  const uid = useId();
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  // A link to a section, here or from another page
  useEffect(() => {
    function openHash() {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!target) return;
      const index = panelRefs.current.findIndex((panel) => panel?.contains(target));
      if (index < 0) return;
      flushSync(() => setActive(index));
      // The inner tabs answer first, so by now the section has its place
      if (!nested) target.scrollIntoView();
    }
    const onHash = () => requestAnimationFrame(openHash);
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [nested]);

  // React only writes `hidden`. "until-found" lets the browser search inside.
  useEffect(() => {
    const cleanups = panelRefs.current.map((panel, index) => {
      if (!panel) return undefined;
      if (index !== active) panel.setAttribute("hidden", "until-found");
      const onMatch = (event: Event) => {
        if (event.target === panel) setActive(index);
      };
      panel.addEventListener("beforematch", onMatch);
      return () => panel.removeEventListener("beforematch", onMatch);
    });
    return () => cleanups.forEach((cleanup) => cleanup?.());
  }, [active]);

  // On a phone the row can be wider than the screen: it follows the choice.
  useEffect(() => {
    const row = list.current;
    const tab = row?.children[active] as HTMLElement | undefined;
    if (!row || !tab) return;
    // Already whole: moving the row would only break its margin
    const end = tab.offsetLeft + tab.offsetWidth;
    if (tab.offsetLeft >= row.scrollLeft && end <= row.scrollLeft + row.clientWidth) return;
    row.scrollTo({
      left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [active]);

  function open(index: number) {
    flushSync(() => setActive(index));
    window.history.replaceState(null, "", `#${items[index].id}`);
    (list.current?.children[index] as HTMLElement | undefined)?.focus({ preventScroll: true });
    // Past the start of the panel, go back to it. Otherwise nothing moves.
    const panel = panelRefs.current[index];
    // The inner row may have scrolled away, above the window
    const bar = Math.max(0, list.current?.getBoundingClientRect().bottom ?? 0);
    if (panel && panel.getBoundingClientRect().top < bar - 1) {
      panel.scrollIntoView({ behavior: "instant" });
    }
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const last = items.length - 1;
    const target = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    open(target);
  }

  return (
    <div className={nested ? "case-pick" : "case-tabs"}>
      <div className={nested ? "case-pick__bar" : "case-nav"}>
        <div ref={list} role="tablist" aria-label={label} onKeyDown={onKeyDown}>
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${uid}-tab-${item.id}`}
              aria-controls={`${uid}-panel-${item.id}`}
              aria-selected={index === active}
              tabIndex={index === active ? 0 : -1}
              onClick={() => open(index)}
            >
              {item.icon ? <Icon name={item.icon} inline /> : null}
              {item.label}
            </button>
          ))}
        </div>
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          ref={(node) => {
            panelRefs.current[index] = node;
          }}
          role="tabpanel"
          id={`${uid}-panel-${item.id}`}
          aria-labelledby={`${uid}-tab-${item.id}`}
          className="case-panel"
          hidden={index !== active}
        >
          {panels[index]}
          {index < items.length - 1 ? (
            <button type="button" className="case-onward" onClick={() => open(index + 1)}>
              <span>
                <span className="text-secondary">{next}:</span> {items[index + 1].label}
              </span>
              <Icon name="arrow" />
            </button>
          ) : null}
        </div>
      ))}
    </div>
  );
}
