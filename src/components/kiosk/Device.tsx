"use client";

import { fill } from "@/components/case/fill";
import { KIOSK_TEXT, textOf } from "@/content/kiosk/kiosk";
import { PRODUCT_IDS, PRODUCTS, type Format } from "@/content/kiosk/machine";
import Kiosk from "./Kiosk";
import Photo from "./Photo";
import { useStore } from "./store";
import KioskIcon from "./KioskIcon";

const SHELVED = PRODUCT_IDS.filter((id) => PRODUCTS[id].slot).sort((a, b) =>
  (PRODUCTS[a].slot ?? "").localeCompare(PRODUCTS[b].slot ?? ""),
);

/** The spring that holds a row of products and pushes the first one out. */
const COILS = Array.from({ length: 19 }, (_, i) => `M${i * 6 - 8} 15C${i * 6 - 12} -3 ${i * 6 + 3} -3 ${i * 6 - 1} 15`).join("");

function Coil() {
  return (
    <svg className="by-coil" viewBox="0 0 100 16" preserveAspectRatio="none">
      <path d={COILS} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** What is left behind the glass. The stock column of the operator says the same in numbers. */
function Glass() {
  const { machine: m } = useStore();
  const next = m.screen.name === "dispense" ? m.units.find((unit) => unit.status === "waiting")?.id : null;
  return (
    <ul className="by-glass" aria-hidden="true">
      {SHELVED.filter((id) => m.config.products[id].on).map((id) => (
        <li
          key={id}
          data-turning={id === next || undefined}
          data-chosen={m.lines.some((line) => line.id === id) || id === next || undefined}
        >
          <div>
            {Array.from({ length: Math.min(3, m.stock[id]) }, (_, i) => (
              <Photo key={i} config={m.config} id={id} className="" />
            ))}
          </div>
          <Coil />
          <span>{PRODUCTS[id].slot}</span>
        </li>
      ))}
    </ul>
  );
}

/** Where products come out: the hatch of a machine, or the counter of a restaurant. */
function Out() {
  const { machine: m, dispatch, t, lang } = useStore();
  const names = m.hatch.map((id) => textOf(m.config, KIOSK_TEXT[lang], id).name).join(", ");
  const vending = m.venue === "vending";
  return (
    <div className="by-hatch" role="group" aria-label={vending ? t.hatch : t.counter}>
      {m.hatch.length > 0 ? (
        <>
          <ul aria-hidden="true">
            {m.hatch.map((id, index) => (
              <li key={index}>
                <Photo config={m.config} id={id} className="" />
              </li>
            ))}
          </ul>
          <button type="button" className="by-key" onClick={() => dispatch({ type: "collect" })}>
            <KioskIcon name="hand" />
            {t.collect}
            <span className="sr-only">: {names}</span>
          </button>
        </>
      ) : (
        <p>{vending ? t.hatchEmpty : fill(t.counterEmpty, { n: m.order })}</p>
      )}
    </div>
  );
}

/** Where the panel starts and ends above the floor, and how far a seated person reaches. In centimetres. */
const HEIGHTS: Record<Format, { top: number; base: number }> = {
  portrait: { top: 150.8, base: 80 },
  landscape: { top: 118.6, base: 85 },
};
const REACH = 122;

function Ruler() {
  const { machine: m, lang } = useStore();
  const { top, base } = HEIGHTS[m.format];
  const metres = new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <ul className="by-ruler" aria-hidden="true">
      {[top, REACH, base]
        .filter((cm) => cm <= top)
        .map((cm) => (
          <li key={cm} data-reach={cm === REACH || undefined} style={{ top: `${((top - cm) / (top - base)) * 100}%` }}>
            {metres.format(cm / 100)} m
          </li>
        ))}
    </ul>
  );
}

/** The body around the screen: a vending machine or a self-order kiosk, standing or on a counter. */
export default function Device() {
  const { machine: m } = useStore();
  return (
    <div className="by-device" data-venue={m.venue} data-format={m.format}>
      <div className="by-body">
        {m.venue === "vending" ? <Glass /> : null}
        <Kiosk />
        <Ruler />
        <Out />
      </div>
    </div>
  );
}
