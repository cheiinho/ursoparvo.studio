"use client";

import { useEffect, useState } from "react";
import Rich from "@/components/case/Rich";
import { SCHEMES, type Scheme } from "./scheme";
import Stages, { usePlaying, type PlayText } from "./Stages";
import Wire from "./Wire";

const STEP_MS = 3000;

/** Schemes that go through the same moments together. They play until someone touches them. */
export default function Film({
  schemes,
  steps,
  look,
  alt,
  text,
  caption,
  className = "",
}: {
  schemes: readonly Scheme["id"][];
  steps: readonly { title: string; detail?: string }[];
  /** The moment that touching a product leads to. */
  look: number;
  /** What the drawing shows. */
  alt: string;
  text: PlayText;
  /** Without one, the detail of each moment is written under it. */
  caption?: string;
  className?: string;
}) {
  const [{ step, chosen }, setAt] = useState({ step: 0, chosen: 0 });
  const { sheet, playing, running, setPlaying } = usePlaying();

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => setAt((at) => (at.step + 1 < steps.length ? { ...at, step: at.step + 1 } : { step: 0, chosen: at.chosen + 1 })),
      STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [running, step, steps.length]);

  const go = (next: Partial<{ step: number; chosen: number }>) => {
    setAt((at) => ({ ...at, ...next }));
    setPlaying(false);
  };

  return (
    <figure ref={sheet} className={`by-drawing ${className}`}>
      <div className="by-sheet by-scene" role="img" aria-label={alt} data-count={schemes.length}>
        {schemes.map((id) => (
          <Wire
            key={id}
            scheme={SCHEMES[id]}
            step={step}
            chosen={chosen}
            playing={running}
            onNext={() => go({ step: (step + 1) % steps.length })}
            onChoose={(index) => go({ step: look, chosen: index })}
          />
        ))}
      </div>
      <Stages
        items={steps.map(({ title }) => title)}
        current={step}
        onPick={(index) => go({ step: index })}
        playing={playing}
        running={running}
        onPlay={() => setPlaying(!playing)}
        text={text}
        ms={STEP_MS}
      />
      <figcaption className="type-nota text-secondary">
        <Rich text={caption ?? steps[step].detail ?? ""} />
      </figcaption>
    </figure>
  );
}
