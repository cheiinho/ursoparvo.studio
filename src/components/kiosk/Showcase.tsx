"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/components/gallery/preferences";
import type { KioskLang } from "@/content/kiosk/kiosk";
import type { KioskContent } from "@/content/kiosk/types";
import Still, { machineAt } from "./Still";

const STEP_MS = 3200;

/** The same purchase on both pieces of equipment, moment by moment. */
export default function Showcase({
  text: t,
  steps,
  lang,
}: {
  text: KioskContent["hero"];
  steps: KioskContent["process"]["steps"];
  lang: KioskLang;
}) {
  const [step, setStep] = useState(1);
  const [asked, setAsked] = useState<boolean | null>(null);
  const still = useReducedMotion();
  const playing = asked ?? !still;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setStep((at) => (at + 1) % steps.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, step, steps.length]);

  return (
    <figure className="by-hero case-wide">
      <div className="by-hero__scene">
        <div className="by-hero__machine" role="img" aria-label={t.vending}>
          <Still key={step} m={machineAt("portrait", step)} lang={lang} live />
        </div>
        <div className="by-hero__counter" role="img" aria-label={t.restaurant}>
          <Still key={step} m={machineAt("landscape", step)} lang={lang} live />
        </div>
      </div>
      <div className="by-hero__steps" data-playing={playing || undefined}>
        <ol>
          {steps.map(({ title }, index) => (
            <li key={title}>
              <button
                type="button"
                aria-pressed={index === step}
                onClick={() => {
                  setStep(index);
                  setAsked(false);
                }}
              >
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
      <figcaption className="type-nota text-secondary">{t.caption}</figcaption>
    </figure>
  );
}
