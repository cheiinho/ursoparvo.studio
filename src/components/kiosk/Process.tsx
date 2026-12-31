"use client";

import { useId, useState, type CSSProperties } from "react";
import { BRANDS, type Brand } from "@/content/kiosk/brands";
import type { KioskLang } from "@/content/kiosk/kiosk";
import { FORMATS, type Format } from "@/content/kiosk/machine";
import type { KioskContent } from "@/content/kiosk/types";
import { Choice } from "./Controls";
import Still, { machineAt } from "./Still";

/** One structure on the left, the same one dressed by an operator on the right. Drag to compare. */
export default function Process({
  text: t,
  formats,
  lang,
}: {
  text: KioskContent["process"];
  formats: Record<Format, string>;
  lang: KioskLang;
}) {
  const [step, setStep] = useState(1);
  const [format, setFormat] = useState<Format>("portrait");
  const [brand, setBrand] = useState<Brand>("care");
  const [shown, setShown] = useState(50);
  const slider = useId();
  const m = machineAt(format, step);

  return (
    <div className="by-process case-wide" data-format={format}>
      <div className="by-process__side">
        <Choice legend={t.format} options={FORMATS} names={formats} value={format} onChange={setFormat} />
        <Choice legend={t.brand} options={BRANDS} names={t.brands} value={brand} onChange={setBrand} />
        <ol className="by-process__steps">
          {t.steps.map(({ title, detail }, index) => (
            <li key={title}>
              <button type="button" aria-pressed={index === step} onClick={() => setStep(index)}>
                <b>{index + 1}</b>
                <span>
                  {title}
                  <small>{detail}</small>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <figure className="by-compare">
        <div
          className="by-compare__screens"
          style={{ "--shown": `${shown}%` } as CSSProperties}
          role="img"
          aria-label={`${t.steps[step].title}. ${t.steps[step].detail}`}
        >
          <div inert>
            <Still key={`${format}-${step}-${brand}`} m={m} lang={lang} brand={brand} />
            <Still key={`${format}-${step}`} m={m} lang={lang} />
          </div>
          {format === "portrait" ? <span className="by-compare__reach">
              <b>{t.reach}</b>
            </span> : null}
          <i className="by-compare__edge" />
        </div>
        <figcaption>
          <label className="sr-only" htmlFor={slider}>
            {t.slider}
          </label>
          <span aria-hidden="true">{t.structure}</span>
          <input
            id={slider}
            type="range"
            min={0}
            max={100}
            value={shown}
            aria-valuetext={`${t.structure} ${shown}%`}
            onChange={(event) => setShown(Number(event.target.value))}
          />
          <span aria-hidden="true">{t.final}</span>
        </figcaption>
      </figure>
    </div>
  );
}
