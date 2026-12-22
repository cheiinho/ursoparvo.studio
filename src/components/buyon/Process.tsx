"use client";

import { useId, useState, type CSSProperties } from "react";
import { euros, KIOSK_TEXT, type KioskLang } from "@/content/buyon/kiosk";
import {
  FORMATS,
  initialMachine,
  reduce,
  type Action,
  type Format,
  type Machine,
} from "@/content/buyon/machine";
import type { BuyonContent } from "@/content/buyon/types";
import { Choice } from "./Controls";
import Frame from "./Frame";
import type { Ctx } from "./screens";

/** The five moments of a purchase, reached the way a person reaches them. */
const PATH: Record<Format, readonly Action[][]> = {
  portrait: [
    [],
    [{ type: "go", screen: { name: "home" } }, { type: "add", id: "cola" }],
    [{ type: "go", screen: { name: "product", id: "vinegar" } }],
    [{ type: "add", id: "vinegar" }, { type: "go", screen: { name: "basket" } }],
    [{ type: "pay", method: "card" }, { type: "present" }, { type: "settle" }, { type: "drop" }, { type: "drop" }, { type: "drop" }],
  ],
  landscape: [
    [],
    [{ type: "go", screen: { name: "home" } }, { type: "add", id: "burger" }],
    [{ type: "go", screen: { name: "product", id: "fries" } }],
    [{ type: "add", id: "fries" }, { type: "go", screen: { name: "basket" } }],
    [{ type: "pay", method: "card" }, { type: "present" }, { type: "settle" }, { type: "drop" }, { type: "drop" }, { type: "drop" }],
  ],
};

const machineAt = (format: Format, step: number): Machine =>
  PATH[format]
    .slice(0, step + 1)
    .flat()
    .reduce(reduce, { ...initialMachine(format === "portrait" ? "vending" : "restaurant"), format });

const nothing = () => {};

/** One screen, standing still: the real one, or only its structure. */
function Still({ m, lang, wire = false }: { m: Machine; lang: KioskLang; wire?: boolean }) {
  const t = KIOSK_TEXT[lang];
  const c: Ctx = { m, dispatch: nothing, t, lang, money: (cents) => euros(cents, lang) };
  return (
    <div className="by-screen by-still" data-format={m.format} data-theme={wire ? "wire" : "light"} lang={lang}>
      <div className="by-stage">
        <Frame
          c={c}
          tools={[
            { icon: "access", name: t.tools.access, run: nothing },
            { icon: "language", name: t.tools.language, run: nothing },
            { icon: "help", name: t.tools.help, run: nothing },
            { icon: "home", name: t.tools.home, run: nothing },
          ]}
        />
      </div>
    </div>
  );
}

/** Drag to take the colour off a screen and see what holds it up. */
export default function Process({
  text: t,
  formats,
  lang,
}: {
  text: BuyonContent["process"];
  formats: Record<Format, string>;
  lang: KioskLang;
}) {
  const [step, setStep] = useState(1);
  const [format, setFormat] = useState<Format>("portrait");
  const [shown, setShown] = useState(50);
  const slider = useId();
  const m = machineAt(format, step);

  return (
    <div className="by-process case-wide" data-format={format}>
      <div className="by-process__side">
        <Choice legend={t.format} options={FORMATS} names={formats} value={format} onChange={setFormat} />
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
            <Still key={`${format}-${step}`} m={m} lang={lang} />
            <Still key={`${format}-${step}-wire`} m={m} lang={lang} wire />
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
