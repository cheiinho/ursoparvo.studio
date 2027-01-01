"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import Icon from "@/components/case/Icon";
import type { Painting } from "@/content/dict/studio";

/** Enough pictures in one lap to fill the widest page, however few there are. */
const LAP = 24;
const SECONDS_EACH = 7;

type Props = {
  label: string;
  items: readonly Painting[];
  motion: { pause: string; play: string };
  /** The legend, under the strip. */
  children: ReactNode;
};

/** A strip of paintings that runs without end, from one side of the screen to the other. One painting alone stays still. */
export default function Paintings({ label, items, motion, children }: Props) {
  const [playing, setPlaying] = useState(true);
  const runs = items.length > 1;
  const lap = runs ? Math.ceil(LAP / items.length) * items.length : items.length;
  const strip = Array.from({ length: runs ? lap * 2 : lap }, (_, index) => items[index % items.length]);

  return (
    <section className="about__paintings" aria-label={label}>
      {/* Whoever asks for less motion gets a strip to scroll by hand, so it takes focus */}
      <div
        className="about__window"
        tabIndex={runs ? 0 : undefined}
        role={runs ? "group" : undefined}
        aria-label={runs ? label : undefined}
      >
        <ul
          className="about__strip"
          data-runs={runs || undefined}
          data-paused={!playing || undefined}
          style={{ "--lap": `${lap * SECONDS_EACH}s` } as CSSProperties}
        >
          {strip.map(({ src, width, height, alt, name, year }, index) => (
            <li key={index} aria-hidden={index >= items.length || undefined}>
              <figure>
                <Image
                  src={src}
                  alt={index < items.length ? alt : ""}
                  width={width}
                  height={height}
                  sizes="200px"
                />
                <figcaption className="type-nota text-secondary">
                  <cite lang="pt-PT">{name}</cite>, {year}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <div className="site-container about__under">
        {runs && (
          <button
            type="button"
            className="about__pause"
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? motion.pause : motion.play}
          >
            <Icon name={playing ? "hold" : "play"} inline />
          </button>
        )}
        {children}
      </div>
    </section>
  );
}
