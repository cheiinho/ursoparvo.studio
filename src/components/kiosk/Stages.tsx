"use client";

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { useReducedMotion } from "@/components/gallery/preferences";

export type PlayText = { play: string; pause: string };

/** Whether any of it can be seen, so nothing plays for nobody. */
export function useInView(ref: RefObject<Element | null>): boolean {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.35 });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, [ref]);
  return seen;
}

/** A drawing plays by itself until someone touches it, and not at all with reduced motion. */
export function usePlaying() {
  const [asked, setAsked] = useState<boolean | null>(null);
  const still = useReducedMotion();
  const sheet = useRef<HTMLElement>(null);
  const seen = useInView(sheet);
  const playing = asked ?? !still;
  return { sheet, playing, running: playing && seen, watched: seen && !playing, setPlaying: setAsked };
}

/** Under every drawing: its moments, which one it is at, and a button to play or stop it. */
export default function Stages({
  items,
  current,
  onPick,
  playing,
  running = playing,
  onPlay,
  text,
  ms,
}: {
  items: readonly string[];
  current: number;
  onPick: (index: number) => void;
  playing: boolean;
  /** Playing and in view: only then does the line fill up. */
  running?: boolean;
  onPlay: () => void;
  text: PlayText;
  /** How long each moment lasts. Without it the line does not count time. */
  ms?: number;
}) {
  return (
    <div className="by-stages" data-running={(running && ms !== undefined) || undefined} style={{ "--n": items.length, "--ms": `${ms ?? 0}ms` } as CSSProperties}>
      <ol>
        {items.map((title, index) => (
          <li key={title}>
            <button type="button" aria-pressed={index === current} onClick={() => onPick(index)}>
              {title}
            </button>
          </li>
        ))}
      </ol>
      <button type="button" className="by-stages__play" onClick={onPlay}>
        <svg viewBox="0 0 24 24" className="by-icon" aria-hidden="true">
          <path d={playing ? "M8.5 5v14M15.5 5v14" : "M7 4.5 19 12 7 19.5Z"} />
        </svg>
        {playing ? text.pause : text.play}
      </button>
    </div>
  );
}

/** One choice among a few: joined boxes, the chosen one filled. */
export function Choice<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="by-choice" role="group" aria-label={label}>
      {options.map(([id, name]) => (
        <button key={id} type="button" aria-pressed={id === value} onClick={() => onChange(id)}>
          {name}
        </button>
      ))}
    </div>
  );
}
