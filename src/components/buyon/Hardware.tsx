"use client";

import type { Dispatch } from "react";
import { fill } from "@/components/case/fill";
import { euros, KIOSK_TEXT, type KioskLang } from "@/content/buyon/kiosk";
import {
  COINS,
  dueOf,
  PRODUCTS,
  VOUCHER_VALUE,
  type Action,
  type Machine,
} from "@/content/buyon/machine";
import type { SimulatorText } from "@/content/buyon/types";
import KioskIcon from "./KioskIcon";

type Props = {
  machine: Machine;
  dispatch: Dispatch<Action>;
  t: SimulatorText;
  /** Language of the page, not of the screen. */
  lang: KioskLang;
};

export function Hatch({ machine: m, dispatch, t, lang }: Props) {
  const names = m.hatch.map((id) => KIOSK_TEXT[lang].products[id].name).join(", ");
  return (
    <div className="by-hatch" role="group" aria-label={t.hatch}>
      <div className="by-hatch__glass">
        {m.hatch.length > 0 ? (
          <>
            <ul aria-hidden="true">
              {m.hatch.map((id, index) => (
                <li key={index}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/buyon/${PRODUCTS[id].image}.webp`} alt="" />
                </li>
              ))}
            </ul>
            <button type="button" className="by-key" onClick={() => dispatch({ type: "collect" })}>
              {t.collect}
              <span className="sr-only">: {names}</span>
            </button>
          </>
        ) : (
          <p>{t.hatchEmpty}</p>
        )}
      </div>
    </div>
  );
}

export default function Hardware({ machine: m, dispatch, t, lang }: Props) {
  const due = dueOf(m);
  const { payment } = m;
  const waiting = payment && payment.status !== "checking" ? payment.method : null;
  const canTap =
    m.config.service && m.lines.length > 0 && due > 0 && payment?.status !== "checking";
  const tap = (method: "card" | "mbway" | "alipay") => {
    dispatch({ type: "go", screen: { name: "basket" } });
    dispatch({ type: "pay", method });
    dispatch({ type: "present" });
  };
  const money = (cents: number) => euros(cents, lang);

  return (
    <section className="by-panel by-hardware" aria-labelledby="by-hardware-title">
      <header>
        <h3 id="by-hardware-title" className="type-h4">
          {t.hardware}
        </h3>
        <p className="type-nota text-secondary">{t.hardwareNote}</p>
      </header>
      <div className="by-hardware__slots">
        <div className="by-slot" role="group" aria-label={t.reader}>
          <p className="case-label">{t.reader}</p>
          <button
            type="button"
            className="by-key"
            data-wanted={waiting === "card" || undefined}
            disabled={!canTap}
            onClick={() => tap("card")}
          >
            <KioskIcon name="card" />
            {t.card}
          </button>
          <button
            type="button"
            className="by-key"
            data-wanted={waiting === "mbway" || waiting === "alipay" || undefined}
            disabled={!canTap}
            onClick={() => tap(waiting === "alipay" ? "alipay" : "mbway")}
          >
            <KioskIcon name="phone" />
            {t.phone}
          </button>
          <button
            type="button"
            className="by-key"
            data-wanted={waiting === "voucher" || undefined}
            onClick={() => dispatch({ type: "insert", amount: VOUCHER_VALUE })}
          >
            <KioskIcon name="voucher" />
            {fill(t.voucher, { amount: money(VOUCHER_VALUE) })}
          </button>
        </div>
        <div className="by-slot" role="group" aria-label={t.coins}>
          <p className="case-label">{t.coins}</p>
          <div className="by-coins">
            {COINS.map((amount) => (
              <button
                key={amount}
                type="button"
                className="by-key by-coin"
                data-wanted={waiting === "money" || undefined}
                aria-label={fill(t.insert, { amount: money(amount) })}
                onClick={() => dispatch({ type: "insert", amount })}
              >
                {money(amount)}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="by-key"
            disabled={m.credit === 0 || m.screen.name === "dispense"}
            onClick={() => dispatch({ type: "returnCredit" })}
          >
            <KioskIcon name="money" />
            {t.returnCredit}
          </button>
        </div>
      </div>
      <fieldset className="by-faults">
        <legend className="case-label">{t.faults}</legend>
        {(["refuse", "jam"] as const).map((fault) => (
          <label key={fault}>
            <input
              type="checkbox"
              checked={m.faults[fault]}
              onChange={(event) => dispatch({ type: "fault", fault, on: event.target.checked })}
            />
            {t[fault]}
          </label>
        ))}
      </fieldset>
    </section>
  );
}
