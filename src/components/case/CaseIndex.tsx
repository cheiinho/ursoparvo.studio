"use client";

import { useEffect, useState } from "react";
import type { CaseItem } from "@/content/case";
import Icon from "./Icon";

/** A part of the case, with the topics it goes through when it has several. */
export type IndexPart = CaseItem & { pieces?: readonly CaseItem[] };

const topicsOf = (part: IndexPart) => part.pieces ?? [part];

/** Id of where a topic starts. The first of a part starts where the part does. */
const startId = (parts: readonly IndexPart[], id: string) =>
  parts.find((part) => topicsOf(part)[0].id === id)?.id ?? id;

const startOf = (parts: readonly IndexPart[], id: string) =>
  document.getElementById(startId(parts, id));

/** Scrolls to a topic, with the header out of the way until the page is still. */
function jumpTo(start: HTMLElement) {
  const root = document.documentElement;
  root.dataset.jumping = "";
  root.dataset.header = "hidden";

  // The jump is over when the page has been still for a moment
  let timer = 0;
  const settle = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      window.removeEventListener("scroll", settle);
      delete root.dataset.jumping;
    }, 150);
  };
  window.addEventListener("scroll", settle, { passive: true });
  settle();
  start.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
}

/**
 * The way around a case, which reads as one page. On a wide screen the whole
 * list stands beside the text. On a phone it is one bar at the top, with the
 * phone's own picker. Both follow the reader and go straight to a topic.
 */
export default function CaseIndex({ label, parts }: { label: string; parts: readonly IndexPart[] }) {
  const [current, setCurrent] = useState(topicsOf(parts[0])[0].id);

  // Follow the reader: the topic on show, and the header when they go back up
  useEffect(() => {
    const root = document.documentElement;
    let last = window.scrollY;
    let frame = 0;

    function update() {
      frame = 0;
      const y = window.scrollY;
      const line = window.innerHeight * 0.35;
      let here = topicsOf(parts[0])[0].id;
      for (const { id } of parts.flatMap(topicsOf)) {
        const start = startOf(parts, id);
        if (start && start.getBoundingClientRect().top <= line) here = id;
      }
      setCurrent(here);

      const moved = y - last;
      const atEnd = y + window.innerHeight >= root.scrollHeight - 2;
      if (y <= 80) root.dataset.header = "shown";
      // A jump is not a reader going back up: the topic keeps the room
      else if (root.dataset.jumping !== undefined || Math.abs(moved) > window.innerHeight / 2)
        root.dataset.header = "hidden";
      else if (Math.abs(moved) < 6 || atEnd) return;
      else root.dataset.header = moved > 0 ? "hidden" : "shown";
      last = y;
    }

    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    // A page opened on a topic starts with the topic in view
    root.dataset.header = last > 80 ? "hidden" : "shown";
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      delete root.dataset.header;
      delete root.dataset.jumping;
    };
  }, [parts]);

  function goTo(id: string) {
    const start = startOf(parts, id);
    if (!start) return null;
    window.history.replaceState(null, "", `#${start.id}`);
    jumpTo(start);
    return start;
  }

  const part = parts.find((item) => topicsOf(item).some(({ id }) => id === current)) ?? parts[0];
  const piece = part.pieces?.find(({ id }) => id === current);

  const link = (item: CaseItem, id: string, here: boolean) => (
    <a
      href={`#${startId(parts, id)}`}
      aria-current={here ? "location" : undefined}
      onClick={(event) => {
        // A new tab or window stays with the browser
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const start = goTo(id);
        // The keyboard goes on from the topic, as with any link
        start?.setAttribute("tabindex", "-1");
        start?.focus({ preventScroll: true });
      }}
    >
      {item.icon ? <Icon name={item.icon} inline /> : null}
      {item.label}
    </a>
  );

  return (
    <>
      <nav className="case-index" aria-label={label}>
        <ul>
          {parts.map((item) => (
            <li key={item.id} data-within={(item.pieces && item === part) || undefined}>
              {link(item, topicsOf(item)[0].id, !item.pieces && item === part)}
              {item.pieces ? (
                <ul>
                  {item.pieces.map((topic) => (
                    <li key={topic.id}>{link(topic, topic.id, topic === piece)}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </nav>

      <div className="case-bar">
        <div>
          <span className="case-bar__face" aria-hidden="true">
            {part.icon ? <Icon name={part.icon} inline /> : null}
            <span className="case-bar__name">
              <span className={piece ? "text-secondary" : undefined}>{part.label}</span>
              {piece ? <span>{piece.label}</span> : null}
            </span>
            <Icon name="unfold" inline />
          </span>
          {/* Over the face and clear: what opens is the phone's own picker */}
          <select aria-label={label} value={current} onChange={(event) => goTo(event.target.value)}>
            {parts.map((item) =>
              item.pieces ? (
                <optgroup key={item.id} label={item.label}>
                  {item.pieces.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.label}
                    </option>
                  ))}
                </optgroup>
              ) : (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ),
            )}
          </select>
        </div>
      </div>
    </>
  );
}
