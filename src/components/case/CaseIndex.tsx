"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { CaseItem } from "@/content/case";
import Icon from "./Icon";

/** A part of the case, with the pieces it is made of when they open one at a time. */
export type IndexPart = CaseItem & { pieces?: readonly CaseItem[] };

type Labels = { label: string; next: string; close: string };

type Index = {
  parts: readonly IndexPart[];
  /** Id of the piece on show, or of the part when it has no pieces. */
  current: string;
  next: string;
  open: (id: string) => void;
};

const IndexContext = createContext<Index | null>(null);

const firstOf = (part: IndexPart) => (part.pieces ?? [part])[0].id;
const holds = (part: IndexPart, id: string) => (part.pieces ?? [part]).some((item) => item.id === id);

/**
 * The index of a case and the one piece it shows. On a wide screen the index
 * stands beside the piece, whole. On a phone it is one bar that says where the
 * reader is and opens the same list.
 *
 * Every piece is in the page from the start: a link to a section, or the
 * browser's own search, opens the piece that holds it.
 */
export default function CaseIndex({
  parts,
  panels,
  labels,
}: {
  parts: readonly IndexPart[];
  /** One for each part, in the same order. */
  panels: readonly React.ReactNode[];
  labels: Labels;
}) {
  const [current, setCurrent] = useState(firstOf(parts[0]));
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);

  // A link to a section, here or from another page
  useEffect(() => {
    function openHash() {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      const id = target?.closest<HTMLElement>("[data-piece]")?.dataset.piece;
      if (!target || !id || !root.current?.contains(target)) return;
      flushSync(() => setCurrent(id));
      target.scrollIntoView();
    }
    const onHash = () => requestAnimationFrame(openHash);
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // React only writes `hidden`. "until-found" lets the browser search inside.
  useEffect(() => {
    root.current
      ?.querySelectorAll(".case-panel[hidden]")
      .forEach((panel) => panel.setAttribute("hidden", "until-found"));
  }, [current]);

  useEffect(() => {
    const node = root.current;
    const onMatch = (event: Event) => {
      const id = (event.target as HTMLElement).dataset.piece;
      if (id) setCurrent(id);
    };
    node?.addEventListener("beforematch", onMatch);
    return () => node?.removeEventListener("beforematch", onMatch);
  }, []);

  // The sheet belongs to the bar: a window made wide has the index beside it
  useEffect(() => {
    const wide = matchMedia("(min-width: 1200px)");
    const onChange = () => sheet.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  function open(id: string) {
    sheet.current?.close();
    flushSync(() => setCurrent(id));
    window.history.replaceState(null, "", `#${id}`);
    const panel = root.current?.querySelector<HTMLElement>(`[data-piece="${id}"]`);
    if (!panel) return;
    panel.focus({ preventScroll: true });
    // Already at its start, near the top of the window: nothing moves
    const { top } = panel.getBoundingClientRect();
    if (top < (bar.current?.offsetHeight ?? 0) - 1 || top > window.innerHeight / 2) {
      panel.scrollIntoView({ behavior: "instant" });
    }
  }

  const part = parts.find((item) => holds(item, current)) ?? parts[0];
  const piece = part.pieces?.find((item) => item.id === current);
  const list = <IndexList parts={parts} current={current} open={open} />;

  return (
    <IndexContext value={{ parts, current, next: labels.next, open }}>
      <div ref={root} className="case-body">
        <nav className="case-index" aria-label={labels.label}>
          {list}
        </nav>

        <div ref={bar} className="case-bar">
          <button type="button" aria-haspopup="dialog" onClick={() => sheet.current?.showModal()}>
            {part.icon ? <Icon name={part.icon} inline /> : null}
            <span className="sr-only">{labels.label}: </span>
            <span className="case-bar__name">
              <span className={piece ? "text-secondary" : undefined}>{part.label}</span>
              {piece ? <span>{piece.label}</span> : null}
            </span>
            <Icon name="unfold" inline />
          </button>
        </div>

        <dialog
          ref={sheet}
          className="case-sheet"
          aria-label={labels.label}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          <div>
            <div className="case-sheet__head">
              <p className="case-label">{labels.label}</p>
              <button type="button" onClick={() => sheet.current?.close()}>
                <Icon name="cross" inline />
                {labels.close}
              </button>
            </div>
            <nav aria-label={labels.label}>{list}</nav>
          </div>
        </dialog>

        <div className="case-panels">
          {parts.map((item, index) =>
            item.pieces ? (
              <div key={item.id} className="case-panel" hidden={item !== part}>
                {panels[index]}
              </div>
            ) : (
              <Panel key={item.id} item={item} hidden={item !== part}>
                {panels[index]}
              </Panel>
            ),
          )}
        </div>
      </div>
    </IndexContext>
  );
}

function IndexList({ parts, current, open }: Pick<Index, "parts" | "current" | "open">) {
  const link = (item: CaseItem, id: string, here: boolean) => (
    <a
      href={`#${id}`}
      aria-current={here ? "true" : undefined}
      onClick={(event) => {
        // A new tab or window stays with the browser
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        open(id);
      }}
    >
      {item.icon ? <Icon name={item.icon} inline /> : null}
      {item.label}
    </a>
  );

  return (
    <ul className="case-list">
      {parts.map((part) => (
        <li key={part.id} data-within={(part.pieces && holds(part, current)) || undefined}>
          {link(part, firstOf(part), !part.pieces && part.id === current)}
          {part.pieces ? (
            <ul>
              {part.pieces.map((piece) => (
                <li key={piece.id}>{link(piece, piece.id, piece.id === current)}</li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

function Panel({
  item,
  hidden,
  children,
}: {
  item: CaseItem;
  hidden: boolean;
  children: React.ReactNode;
}) {
  const index = useContext(IndexContext);
  if (!index) return children;

  // What comes after this piece: the next one, or the part that follows
  const order = index.parts.flatMap((part) =>
    (part.pieces ?? [part]).map((piece, at) => ({ id: piece.id, piece, part, first: at === 0 })),
  );
  const next = order[order.findIndex(({ id }) => id === item.id) + 1];

  return (
    <div
      data-piece={item.id}
      role="group"
      aria-label={item.label}
      tabIndex={-1}
      className="case-panel"
      hidden={hidden}
    >
      {children}
      {next ? (
        <button type="button" className="case-onward" onClick={() => index.open(next.id)}>
          <span>
            <span className="text-secondary">{index.next}:</span>{" "}
            {(next.first ? next.part : next.piece).label}
          </span>
          <Icon name="arrow" />
        </button>
      ) : null}
    </div>
  );
}

/** The pieces of one part, one at a time. A closed part keeps its first one ready. */
export function Pieces({ of, panels }: { of: string; panels: readonly React.ReactNode[] }) {
  const index = useContext(IndexContext);
  const part = index?.parts.find((item) => item.id === of);
  if (!index || !part?.pieces) return panels;
  const shown = holds(part, index.current) ? index.current : firstOf(part);
  return part.pieces.map((piece, at) => (
    <Panel key={piece.id} item={piece} hidden={piece.id !== shown}>
      {panels[at]}
    </Panel>
  ));
}
