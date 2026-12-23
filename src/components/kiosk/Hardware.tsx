"use client";

import { fill } from "@/components/case/fill";
import { euros } from "@/content/kiosk/kiosk";
import { COINS, dueOf, isPending, VOUCHER_VALUE } from "@/content/kiosk/machine";
import KioskIcon from "./KioskIcon";
import { useStore } from "./store";

/** Reader, coins and the faults a visitor can ask for. */
export default function Hardware() {
  const { machine: m, dispatch, t, lang } = useStore();
  const vending = m.venue === "vending";
  const due = dueOf(m);
  const { payment } = m;
  const waiting = payment && !isPending(payment) ? payment.method : null;
  const canTap =
    m.config.service && m.lines.length > 0 && due > 0 && !isPending(payment);
  const tap = (method: "card" | "phone") => {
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
            data-wanted={waiting === "phone" || undefined}
            disabled={!canTap}
            onClick={() => tap("phone")}
          >
            <KioskIcon name="phone" />
            {t.phoneTap}
          </button>
          {vending ? (
          <button
            type="button"
            className="by-key"
            data-wanted={waiting === "voucher" || undefined}
            onClick={() => dispatch({ type: "insert", amount: VOUCHER_VALUE })}
          >
            <KioskIcon name="voucher" />
            {fill(t.voucher, { amount: money(VOUCHER_VALUE) })}
          </button>
          ) : null}
        </div>
        {vending ? (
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
        ) : null}
      </div>
      <fieldset className="by-faults">
        <legend className="case-label">{t.faults}</legend>
        {(vending ? (["refuse", "offline", "jam"] as const) : (["refuse", "offline"] as const)).map((fault) => (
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
