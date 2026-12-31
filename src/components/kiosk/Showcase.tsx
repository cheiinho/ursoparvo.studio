"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useReducedMotion } from "@/components/gallery/preferences";
import type { KioskContent } from "@/content/kiosk/types";
import KioskIcon, { type KioskIconName } from "./KioskIcon";
import { COUNTER, MACHINE, type Block, type Box, type Scheme } from "./scheme";

const STEP_MS = 3000;
/** What the main button says at each moment, without words. A machine drops, a restaurant calls. */
const SIGNS: Record<Scheme["id"], readonly KioskIconName[]> = {
  machine: ["next", "basket", "next", "contactless", "below"],
  counter: ["next", "basket", "next", "contactless", "check"],
};

/** Where a block is now. One that is not shown waits in the last place it had. */
function placeOf({ at }: Block, step: number): { box: Box; shown: boolean } {
  const now = at[step];
  if (now) return { box: now, shown: true };
  const last = at.slice(0, step).findLast((box) => box !== null) ?? at.find((box) => box !== null);
  return { box: last ?? [0, 0, 0, 0], shown: false };
}

/** Blocks and nothing else. The same ones move from moment to moment, and all of them can be touched. */
function Wire({
  scheme,
  step,
  chosen,
  playing,
  onNext,
  onChoose,
}: {
  scheme: Scheme;
  step: number;
  chosen: number;
  playing: boolean;
  onNext: () => void;
  onChoose: (index: number) => void;
}) {
  const [width, height] = scheme.size;
  const pick = chosen % scheme.products;
  const style = ([x, y, w, h]: Box) =>
    ({
      left: `${(x / width) * 100}%`,
      top: `${(y / height) * 100}%`,
      width: `${(w / width) * 100}%`,
      height: `${(h / height) * 100}%`,
    }) as CSSProperties;
  const [x, y, w, h] = scheme.touch(pick)[step];

  return (
    // A shortcut for a finger. The buttons below the scheme do the same for everyone else
    <div className={`by-wire by-wire--${scheme.id}`} style={{ aspectRatio: `${width} / ${height}` }}>
      {scheme.blocks(pick).map((block) => {
        const { box, shown } = placeOf(block, step);
        const press = block.product !== undefined ? () => onChoose(block.product ?? 0) : block.kind === "main" ? onNext : undefined;
        return (
          <span
            key={block.id}
            className="by-wire__block"
            data-kind={block.kind}
            data-hidden={!shown || undefined}
            data-falls={block.falls || undefined}
            data-press={(shown && press !== undefined) || undefined}
            style={style(box)}
            onClick={shown ? press : undefined}
          >
            {block.kind === "picture" ? (
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 0 100 100M100 0 0 100" vectorEffect="non-scaling-stroke" />
              </svg>
            ) : null}
            {block.kind === "main" ? <KioskIcon key={step} name={SIGNS[scheme.id][step]} /> : null}
          </span>
        );
      })}
      {playing ? (
        <span className="by-wire__touch" style={style([x + w / 2, y + h / 2, 0, 0])}>
          <i key={step} />
        </span>
      ) : null}
    </div>
  );
}

/** The same purchase on both pieces of equipment, moment by moment. It plays until someone touches it. */
export default function Showcase({
  text: t,
  steps,
  alt,
  note,
}: {
  text: KioskContent["hero"];
  steps: KioskContent["process"]["steps"];
  /** What the scheme shows, and the note on anonymity. */
  alt: string;
  note: string;
}) {
  const [{ step, chosen }, setAt] = useState({ step: 0, chosen: 0 });
  const [asked, setAsked] = useState<boolean | null>(null);
  const still = useReducedMotion();
  const playing = asked ?? !still;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () =>
        setAt((at) =>
          at.step + 1 < steps.length ? { ...at, step: at.step + 1 } : { step: 0, chosen: at.chosen + 1 },
        ),
      STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [playing, step, steps.length]);

  const go = (next: Partial<{ step: number; chosen: number }>) => {
    setAt((at) => ({ ...at, ...next }));
    setAsked(false);
  };
  const shared = {
    step,
    chosen,
    playing,
    onNext: () => go({ step: (step + 1) % steps.length }),
    onChoose: (index: number) => go({ step: 2, chosen: index }),
  };

  return (
    <figure className="case-picture by-hero">
      <div className="by-hero__scene" role="img" aria-label={alt}>
        <Wire scheme={MACHINE} {...shared} />
        <Wire scheme={COUNTER} {...shared} />
      </div>
      <div className="by-hero__steps" data-playing={playing || undefined}>
        <ol>
          {steps.map(({ title }, index) => (
            <li key={title}>
              <button type="button" aria-pressed={index === step} onClick={() => go({ step: index })}>
                {title}
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="by-hero__play" onClick={() => setAsked(!playing)}>
          <svg viewBox="0 0 24 24" className="by-icon" aria-hidden="true">
            <path d={playing ? "M8.5 5v14M15.5 5v14" : "M7 4.5 19 12 7 19.5Z"} />
          </svg>
          {playing ? t.pause : t.play}
        </button>
      </div>
      <figcaption className="type-nota text-secondary">{t.caption} {note}</figcaption>
    </figure>
  );
}
