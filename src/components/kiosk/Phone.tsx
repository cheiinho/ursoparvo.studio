"use client";

import { useEffect, useRef, useState } from "react";
import { fill } from "@/components/case/fill";
import { euros, KIOSK_TEXT, textOf } from "@/content/kiosk/kiosk";
import {
  available,
  isPending,
  priceOf,
  productsIn,
  totalOf,
  unitsOf,
  VENUE,
  type ProductId,
} from "@/content/kiosk/machine";
import { NO_PREFS, type PrefId, type Prefs } from "@/content/kiosk/prefs";
import type { Place } from "@/content/kiosk/types";
import KioskIcon from "./KioskIcon";
import Photo from "./Photo";
import { useMachine, useStore } from "./store";

const PHONE_PREFS: PrefId[] = ["large", "contrast", "simple", "calm", "voice"];

type View = "find" | "settings" | "shop";

function Shop({
  place,
  prefs,
  onLeave,
  onHandover,
}: {
  place: Place;
  prefs: Prefs;
  onLeave: () => void;
  onHandover: () => void;
}) {
  const { t: page, lang, machine, dispatch: toScreen } = useStore();
  const [released, setReleased] = useState(false);
  const [m, dispatch] = useMachine(place.venue, place.venue === "vending" && !released, machine.pending ?? machine.config);
  const title = useRef<HTMLHeadingElement>(null);
  const t = page.phone;
  const kiosk = KIOSK_TEXT[lang];
  const money = (cents: number) => euros(cents, lang);
  const total = totalOf(m.config, m.lines);
  const step = m.screen.name === "dispense" || m.screen.name === "done" ? m.screen.name : "shop";
  const held = step === "dispense" && place.venue === "vending" && !released;

  useEffect(() => title.current?.focus({ preventScroll: true }), [step, held]);

  const item = (id: ProductId) => {
    const line = m.lines.find((l) => l.id === id);
    const { name } = textOf(m.config, kiosk, id);
    return (
      <li key={id}>
        <Photo config={m.config} id={id} className="" />
        <span>
          {name}
          <small>{money(priceOf(m.config, id))}</small>
        </span>
        <span className="by-phone__switch" data-on={line ? true : undefined}>
        {line ? (
          <>
            <button
              type="button"
              aria-label={fill(kiosk.removeOne, { product: name })}
              onClick={() => dispatch({ type: "quantity", key: line.key, by: -1 })}
            >
              <KioskIcon name="minus" />
            </button>
            <b>{line.qty}</b>
          </>
        ) : null}
        <button
          type="button"
          aria-label={fill(kiosk.add, { product: name })}
          disabled={available(m, id) < 1}
          onClick={() => dispatch({ type: "add", id })}
        >
          <KioskIcon name="plus" />
        </button>
        </span>
      </li>
    );
  };

  if (step !== "shop") {
    const food = place.venue === "restaurant";
    const heading = held
      ? t.paid
      : food
        ? fill(kiosk.order, { n: m.order })
        : step === "done"
          ? kiosk.done
          : kiosk.delivering;
    return (
      <div className="by-phone__view by-phone__view--center">
        <h3 ref={title} tabIndex={-1}>
          {heading}
        </h3>
        <p role="status">
          {held
            ? fill(t.paidBody, { place: place.name })
            : food
              ? step === "done"
                ? fill(kiosk.food.counter, { n: m.order })
                : kiosk.food.preparing
              : step === "done"
                ? kiosk.doneBody
                : kiosk.deliveringBody}
        </p>
        <ul className="by-phone__units">
          {m.units.map((unit, index) => (
            <li key={index}>
              {textOf(m.config, kiosk, unit.id).name}
              <small>{unit.status === "waiting" ? kiosk.status.waiting : kiosk.status.out}</small>
            </li>
          ))}
        </ul>
        {held ? (
          <button type="button" className="by-phone__main" onClick={() => setReleased(true)}>
            <KioskIcon name="below" />
            {t.release}
          </button>
        ) : null}
        {step === "done" ? (
          <button type="button" className="by-phone__main" onClick={onLeave}>
            <KioskIcon name="search" />
            {t.another}
          </button>
        ) : null}
      </div>
    );
  }

  const paying = isPending(m.payment);
  return (
    <>
      <div className="by-phone__view">
        <button type="button" className="by-phone__back" onClick={onLeave}>
          <KioskIcon name="back" />
          {t.places}
        </button>
        <h3 ref={title} tabIndex={-1}>
          {place.name}
        </h3>
        <p>
          {place.city} · {place.code}
        </p>
        {VENUE[place.venue].categories
          .filter((id) => id !== "offers")
          .map((category) => (
            <section key={category}>
              <h4>{kiosk.categories[category]}</h4>
              <ul className="by-phone__items">{productsIn(m, category).map(item)}</ul>
            </section>
          ))}
      </div>
      <div className="by-phone__pay">
        <p role="status">
          {m.lines.length > 0
            ? fill(t.summary, { n: unitsOf(m.lines), amount: money(total) })
            : kiosk.emptyTitle}
        </p>
        <button
          type="button"
          className="by-phone__main"
          disabled={m.lines.length === 0 || paying}
          onClick={() => {
            dispatch({ type: "pay", method: "card" });
            dispatch({ type: "present" });
          }}
        >
          <KioskIcon name={paying ? "clock" : "card"} />
          {paying ? kiosk.sheet.checking : t.pay}
        </button>
        <button
          type="button"
          className="by-phone__second"
          disabled={m.lines.length === 0 || paying}
          onClick={() => {
            toScreen({ type: "handover", venue: place.venue, lines: m.lines, prefs });
            onHandover();
          }}
        >
          <KioskIcon name="screen" />
          {t.handover}
        </button>
      </div>
    </>
  );
}

/** The same places from a phone: find one, order, and take the settings along. */
export default function Phone() {
  const { t: page, lang } = useStore();
  const t = page.phone;
  const kiosk = KIOSK_TEXT[lang];
  const [view, setView] = useState<View>("find");
  const [place, setPlace] = useState<Place | null>(null);
  const [query, setQuery] = useState("");
  const [prefs, setPrefs] = useState<Prefs>(NO_PREFS);
  const wanted = query.trim().toLocaleLowerCase(lang);
  const found = t.list.filter((p) =>
    [p.name, p.city, p.code, page.venues[p.venue]].some((text) =>
      text.toLocaleLowerCase(lang).includes(wanted),
    ),
  );

  return (
    <section
      className="by-phone"
      aria-label={t.label}
      data-large={prefs.large || undefined}
      data-contrast={prefs.contrast || undefined}
    >
      {view === "shop" && place ? (
        <Shop
          key={place.code}
          place={place}
          prefs={prefs}
          onLeave={() => setView("find")}
          onHandover={() => {
            setView("find");
            // The basket is drawn on the big screen first
            requestAnimationFrame(() => {
              const title = document.querySelector<HTMLElement>(".by-device [data-screen-title]");
              title?.focus({ preventScroll: true });
              title?.closest(".by-device")?.scrollIntoView({ block: "center" });
            });
          }}
        />
      ) : (
        <div className="by-phone__view">
          <div className="by-choice" role="group" aria-label={t.label}>
            {(["find", "settings"] as const).map((id) => (
              <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
                {t.tabs[id]}
              </button>
            ))}
          </div>
          {view === "find" ? (
            <>
              <h3>{t.findTitle}</h3>
              <label className="by-phone__search">
                <span className="sr-only">{t.search}</span>
                <KioskIcon name="search" />
                <input
                  type="search"
                  value={query}
                  placeholder={t.search}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
              <p className="sr-only" role="status">
                {fill(t.found, { n: found.length })}
              </p>
              <ul className="by-phone__places">
                {found.map((p) => (
                  <li key={p.code}>
                    <button
                      type="button"
                      onClick={() => {
                        setPlace(p);
                        setView("shop");
                      }}
                    >
                      <KioskIcon name={p.venue === "vending" ? "drinks" : "meals"} />
                      <span>
                        {p.name}
                        <small>
                          {p.city} · {p.code}
                        </small>
                      </span>
                      <KioskIcon name="next" />
                    </button>
                  </li>
                ))}
              </ul>
              {found.length === 0 ? <p>{t.nothing}</p> : null}
            </>
          ) : (
            <>
              <h3>{t.settingsTitle}</h3>
              <p>{t.settingsBody}</p>
              <ul className="by-phone__prefs">
                {PHONE_PREFS.map((id) => (
                  <li key={id}>
                    <label>
                      <span>
                        {kiosk.prefs.items[id].name}
                        <small>{kiosk.prefs.items[id].detail}</small>
                      </span>
                      <input
                        type="checkbox"
                        checked={prefs[id]}
                        onChange={(event) => setPrefs({ ...prefs, [id]: event.target.checked })}
                      />
                    </label>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </section>
  );
}
