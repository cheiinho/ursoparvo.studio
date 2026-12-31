"use client";

import { useEffect, useState } from "react";
import { BRANDS } from "@/content/kiosk/brands";
import type { KioskContent } from "@/content/kiosk/types";
import { COUNTER, MACHINE } from "./scheme";
import Stages, { usePlaying, type PlayText } from "./Stages";
import Wire from "./Wire";

const STEP_MS = 3000;
const LOOKS = [undefined, ...BRANDS];

/** The scheme of the opening, dressed by three operators. Nothing moves: only the look changes. */
export default function Dress({ text: t, play }: { text: KioskContent["brand"]["drawing"]; play: PlayText }) {
  const [look, setLook] = useState(0);
  const [{ step, chosen }, setAt] = useState({ step: 1, chosen: 0 });
  const { sheet, playing, running, setPlaying } = usePlaying();

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setLook((now) => (now + 1) % LOOKS.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [running, look]);

  return (
    <figure ref={sheet} className="by-drawing">
      <div className="by-sheet by-scene by-dress" role="img" aria-label={t.alt} data-count="2" data-brand={LOOKS[look]} onPointerDown={() => setPlaying(false)}>
        {[MACHINE, COUNTER].map((scheme) => (
          <Wire
            key={scheme.id}
            scheme={scheme}
            step={step}
            chosen={chosen}
            playing={false}
            onNext={() => setAt({ chosen, step: (step + 1) % 5 })}
            onChoose={(index) => setAt({ step: 2, chosen: index })}
          />
        ))}
      </div>
      <Stages
        items={t.looks.map(({ title }) => title)}
        current={look}
        onPick={(index) => {
          setLook(index);
          setPlaying(false);
        }}
        playing={playing}
        running={running}
        onPlay={() => setPlaying(!playing)}
        text={play}
        ms={STEP_MS}
      />
      <figcaption className="type-nota text-secondary">{t.looks[look].detail}</figcaption>
    </figure>
  );
}
