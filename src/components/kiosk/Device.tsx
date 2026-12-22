"use client";

import { fill } from "@/components/case/fill";
import { KIOSK_TEXT, textOf } from "@/content/kiosk/kiosk";
import { PRODUCT_IDS, PRODUCTS } from "@/content/kiosk/machine";
import Kiosk from "./Kiosk";
import Photo from "./Photo";
import { useStore } from "./store";
import KioskIcon from "./KioskIcon";

const SHELVED = PRODUCT_IDS.filter((id) => PRODUCTS[id].slot).sort((a, b) =>
  (PRODUCTS[a].slot ?? "").localeCompare(PRODUCTS[b].slot ?? ""),
);

/** What is left behind the glass. The stock column of the operator says the same in numbers. */
function Glass() {
  const { machine } = useStore();
  return (
    <ul className="by-glass" aria-hidden="true">
      {SHELVED.filter((id) => machine.config.products[id].on).map((id) => (
        <li key={id}>
          {Array.from({ length: Math.min(3, machine.stock[id]) }, (_, i) => (
            <Photo key={i} config={machine.config} id={id} className="" />
          ))}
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

/** The body around the screen: a vending machine or a self-order kiosk, standing or on a counter. */
export default function Device() {
  const { machine: m } = useStore();
  return (
    <div className="by-device" data-venue={m.venue} data-format={m.format}>
      <div className="by-body">
        {m.venue === "vending" ? <Glass /> : null}
        <Kiosk />
        <Out />
      </div>
    </div>
  );
}
