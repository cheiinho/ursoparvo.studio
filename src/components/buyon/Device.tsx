"use client";

import { fill } from "@/components/case/fill";
import { KIOSK_TEXT } from "@/content/buyon/kiosk";
import { PRODUCT_IDS, PRODUCTS } from "@/content/buyon/machine";
import Kiosk from "./Kiosk";
import { useStore } from "./store";

const SHELVED = PRODUCT_IDS.filter((id) => PRODUCTS[id].slot).sort((a, b) =>
  (PRODUCTS[a].slot ?? "").localeCompare(PRODUCTS[b].slot ?? ""),
);

/** What is left behind the glass. The stock column of the operator says the same in numbers. */
function Glass() {
  const { machine } = useStore();
  return (
    <ul className="by-glass" aria-hidden="true">
      {SHELVED.map((id) => (
        <li key={id}>
          {Array.from({ length: Math.min(3, machine.stock[id]) }, (_, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={`/images/buyon/${PRODUCTS[id].image}.webp`} alt="" />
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
  const names = m.hatch.map((id) => KIOSK_TEXT[lang].products[id].name).join(", ");
  const vending = m.venue === "vending";
  return (
    <div className="by-hatch" role="group" aria-label={vending ? t.hatch : t.counter}>
      {m.hatch.length > 0 ? (
        <>
          <ul aria-hidden="true">
            {m.hatch.map((id, index) => (
              <li key={index}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/buyon/${PRODUCTS[id].image}.webp`}
                  alt=""
                  data-cover={PRODUCTS[id].cover || undefined}
                />
              </li>
            ))}
          </ul>
          <button type="button" className="by-key" onClick={() => dispatch({ type: "collect" })}>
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
