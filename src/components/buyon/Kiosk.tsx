"use client";

import { useEffect, useEffectEvent, useId, useRef, useState, type ReactNode } from "react";
import { fill } from "@/components/case/fill";
import {
  euros,
  KIOSK_LANG_NAMES,
  KIOSK_LANGS,
  KIOSK_TEXT,
} from "@/content/buyon/kiosk";
import { dueOf, totalOf, unitsOf, type Machine } from "@/content/buyon/machine";
import { NO_PREFS, PREF_IDS, type PrefId } from "@/content/buyon/prefs";
import Keypad, { type Key } from "./Keypad";
import KioskIcon, { type KioskIconName } from "./KioskIcon";
import {
  Attract,
  Basket,
  BasketRail,
  Category,
  countText,
  Delivery,
  Home,
  Knob,
  ProductPage,
  Switch,
  Thumbs,
  Title,
  type Ctx,
} from "./screens";
import { useStore } from "./store";
import { describe, reveal, stopsIn, useVoice } from "./voice";

const IDLE_MS = 60_000;
const CALM_IDLE_MS = 300_000;
const LEAVE_S = 20;
const CALM_LEAVE_S = 60;

/** A panel from the bottom of the screen, where hands already are. */
function Sheet({ onClose, children }: { onClose?: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const label = useId();
  useEffect(() => {
    const heading = ref.current?.querySelector<HTMLElement>("h3");
    if (!heading) return;
    heading.id = label;
    // Someone working the keys or the reader keeps their place outside the screen
    const active = document.activeElement;
    const inside = ref.current?.closest(".by-screen")?.contains(active);
    if (inside || !active || active === document.body) heading.focus({ preventScroll: true });
  }, [label]);
  return (
    <div className="by-veil">
      <div
        ref={ref}
        className="by-sheet"
        role="dialog"
        aria-labelledby={label}
        onKeyDown={(event) => {
          if (event.key === "Escape") onClose?.();
        }}
      >
        {children}
      </div>
    </div>
  );
}

function SheetTitle({ children, live }: { children: ReactNode; live?: boolean }) {
  return (
    <h3 className="by-title" tabIndex={-1} aria-live={live ? "polite" : undefined}>
      {children}
    </h3>
  );
}

function PaymentSheet({ c, payment }: { c: Ctx; payment: NonNullable<Machine["payment"]> }) {
  const { m, t, money, dispatch } = c;
  const { method, status } = payment;
  const due = dueOf(m);
  const cancel = () => dispatch({ type: "cancelPayment" });
  const coins = method === "money" || method === "voucher";
  const wait =
    method === "card" || method === "money" || method === "voucher" ? t.sheet[method] : t.sheet.phone;
  const icon =
    status === "refused"
      ? "alert"
      : method === "money" || method === "voucher"
        ? method
        : method === "card"
          ? "contactless"
          : "phone";

  return (
    <Sheet onClose={cancel}>
      <span className="by-sheet__icon" data-status={status}>
        <KioskIcon name={icon} />
      </span>
      <SheetTitle live>
        {status === "checking"
          ? t.sheet.checking
          : status === "refused"
            ? t.sheet.refused
            : due === 0
              ? t.sheet.enough
              : wait}
      </SheetTitle>
      <p className="by-sheet__amount" aria-live="polite" data-lead data-read>
        {status === "refused"
          ? t.sheet.refusedBody
          : coins
            ? due > 0
              ? fill(t.sheet.missing, { amount: money(due) })
              : money(totalOf(m.config, m.lines))
            : money(due)}
      </p>
      <div className="by-actions">
        <button
          type="button"
          className="by-button by-button--quiet"
          disabled={status === "checking"}
          data-back
          onClick={cancel}
        >
          {status === "refused" ? t.sheet.otherMethod : t.sheet.cancel}
        </button>
        {due === 0 ? (
          <button type="button" className="by-button" onClick={() => dispatch({ type: "payWithCredit" })}>
            {t.payWithCredit}
          </button>
        ) : null}
      </div>
    </Sheet>
  );
}

const PREF_ICONS: Record<PrefId, KioskIconName> = {
  voice: "headphones",
  large: "text",
  contrast: "contrast",
  simple: "check",
  calm: "clock",
  low: "reach",
  left: "hand",
};

/** The first thing in the bottom corner, on every screen, before and during a purchase. */
function AccessSheet({ c, pageLang, onClose }: { c: Ctx; pageLang: "pt" | "en"; onClose: () => void }) {
  const { m, t, dispatch } = c;
  const hidden: PrefId = m.format === "portrait" ? "left" : "low";
  return (
    <Sheet onClose={onClose}>
      <SheetTitle>{t.prefs.title}</SheetTitle>
      <p className="by-lead" data-lead>
        {t.prefs.lead}
      </p>
      <figure className="by-access__phone">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/buyon/qr-${pageLang}.svg`} alt="" />
        <figcaption data-read>
          <strong>{t.phone.title}</strong>
          {t.phone.body}
        </figcaption>
      </figure>
      <ul className="by-prefs">
        {PREF_IDS.filter((id) => id !== hidden).map((id) => (
          <li key={id}>
            <button
              type="button"
              aria-pressed={m.prefs[id]}
              onClick={() => dispatch({ type: "prefs", prefs: { [id]: !m.prefs[id] } })}
            >
              <KioskIcon name={PREF_ICONS[id]} />
              <span>
                {t.prefs.items[id].name}
                <small>{t.prefs.items[id].detail}</small>
              </span>
              <Switch on={m.prefs[id]} />
            </button>
          </li>
        ))}
      </ul>
      <div className="by-actions">
        <button
          type="button"
          className="by-button by-button--quiet"
          onClick={() => dispatch({ type: "prefs", prefs: { ...NO_PREFS, lang: m.prefs.lang } })}
        >
          {t.prefs.reset}
        </button>
        <button type="button" className="by-button" data-back onClick={onClose}>
          {t.sheet.close}
        </button>
      </div>
    </Sheet>
  );
}

type Panel = "access" | "help" | "language" | "idle" | null;

export default function Kiosk() {
  const { machine: m, dispatch, lang: pageLang } = useStore();
  const { screen, config, payment, prefs, format } = m;
  const lang = prefs.lang ?? pageLang;
  const t = KIOSK_TEXT[lang];
  const c: Ctx = { m, dispatch, t, lang, money: (cents) => euros(cents, lang) };
  const [panel, setPanel] = useState<Panel>(null);
  const [called, setCalled] = useState(false);
  const root = useRef<HTMLElement>(null);
  const cursor = useRef<HTMLElement | null>(null);
  const { say, caption } = useVoice(prefs.voice, lang);
  const place = "id" in screen ? `${screen.name}-${screen.id}` : screen.name;
  const count = unitsOf(m.lines);
  const wide = format === "landscape";
  const choosing = screen.name === "home" || screen.name === "category" || screen.name === "product";

  // The button that was pressed is gone with the old screen: focus goes to the new title.
  const shown = useRef(place);
  useEffect(() => {
    if (shown.current === place) return;
    shown.current = place;
    const active = document.activeElement;
    if (active && active !== document.body && !root.current?.contains(active)) return;
    root.current
      ?.querySelector<HTMLElement>("[data-screen-title]")
      ?.focus({ preventScroll: true });
  }, [place]);

  // Nobody there: ask first, then clear the basket and the settings for the next person.
  const [touched, setTouched] = useState(0);
  const watched = screen.name !== "attract" && screen.name !== "dispense" && !payment && config.service;
  const patience = prefs.calm ? CALM_IDLE_MS : IDLE_MS;
  const leaveIn = prefs.calm ? CALM_LEAVE_S : LEAVE_S;
  useEffect(() => {
    if (!watched || panel === "idle") return;
    const timer = setTimeout(() => setPanel("idle"), patience);
    return () => clearTimeout(timer);
  }, [watched, panel, touched, m, patience]);
  useEffect(() => {
    if (panel !== "idle") return;
    const timer = setTimeout(() => {
      setPanel(null);
      dispatch({ type: "leave" });
    }, leaveIn * 1000);
    return () => clearTimeout(timer);
  }, [panel, dispatch, leaveIn]);

  const close = () => setPanel(null);
  const covered = Boolean(panel || payment) && config.service;
  const summary = count > 0 ? `${t.basket}: ${countText(t, count)}, ${c.money(totalOf(config, m.lines))}` : "";

  // ——— Voice and keys ———

  // A finger already knows where it is: only keys and voice need the outline
  const point = (element: HTMLElement | null, outlined = true) => {
    cursor.current?.removeAttribute("data-cursor");
    cursor.current = element;
    if (outlined) element?.setAttribute("data-cursor", "");
    if (element) reveal(element);
  };
  const announceScreen = useEffectEvent((intro: boolean) => {
    point(null);
    const scope = root.current?.querySelector("[role=dialog]") ?? root.current;
    const title = scope?.querySelector<HTMLElement>("h3")?.innerText;
    const lead = scope?.querySelector<HTMLElement>("[data-lead]")?.innerText;
    say([intro ? t.voice.intro : "", title, lead].filter(Boolean).join(" "));
  });
  const announceBasket = useEffectEvent(() => say(summary));

  const spoken = useRef(prefs.voice);
  const scene = `${place} ${panel} ${payment?.status ?? ""} ${lang}`;
  useEffect(() => {
    announceBasket();
  }, [count]);
  useEffect(() => {
    const started = prefs.voice && !spoken.current;
    spoken.current = prefs.voice;
    announceScreen(started);
  }, [scene, prefs.voice]);

  const press = (key: Key) => {
    if (!root.current) return;
    setTouched((n) => n + 1);
    if (key === "back") {
      const scope = root.current.querySelector("[role=dialog]") ?? root.current;
      const back = scope.querySelector<HTMLButtonElement>("[data-back]:not(:disabled)");
      if (back) back.click();
      else if (!covered) dispatch({ type: "go", screen: { name: "home" } });
      return;
    }
    const stops = stopsIn(root.current);
    const at = cursor.current ? stops.indexOf(cursor.current) : -1;
    if (key === "ok") {
      const target = at >= 0 ? stops[at] : null;
      if (target instanceof HTMLButtonElement) {
        target.click();
        // A setting or a filter stays on screen: say what it is now
        if (target.hasAttribute("aria-pressed")) {
          requestAnimationFrame(() => say(describe(target, t.voice)));
        }
      } else if (target) say(describe(target, t.voice));
      return;
    }
    if (stops.length === 0) return;
    const next =
      key === "next" ? (at + 1) % stops.length : (at < 0 ? stops.length : at) - 1;
    const element = stops.at(next) ?? stops[0];
    point(element);
    say(describe(element, t.voice));
  };

  const tools: { icon: KioskIconName; name: string; on?: boolean; run: () => void }[] = [
    {
      icon: "access",
      name: t.tools.access,
      on: PREF_IDS.some((id) => prefs[id]),
      run: () => setPanel("access"),
    },
    { icon: "language", name: t.tools.language, run: () => setPanel("language") },
    {
      icon: "help",
      name: t.tools.help,
      run: () => {
        setCalled(false);
        setPanel("help");
      },
    },
    { icon: "home", name: t.tools.home, run: () => dispatch({ type: "go", screen: { name: "home" } }) },
  ];

  return (
    <>
      <section
        ref={root}
        className="by-screen"
        lang={lang}
        aria-label={t.name}
        data-format={format}
        data-theme={prefs.contrast ? "contrast" : config.theme}
        onPointerDown={() => setTouched((n) => n + 1)}
        onKeyDown={() => setTouched((n) => n + 1)}
        onFocus={(event) => {
          if (event.target instanceof HTMLButtonElement) {
            point(event.target, prefs.voice || event.target.matches(":focus-visible"));
            say(describe(event.target, t.voice));
          }
        }}
      >
        <div
          className="by-stage"
          data-low={(prefs.low && !wide) || undefined}
          data-left={(prefs.left && wide) || undefined}
          data-large={prefs.large || undefined}
          data-voice={prefs.voice || undefined}
        >
          {!config.service ? (
            <div className="by-closed">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/buyon/logo.webp" alt="Buyon" />
              <Title>{t.closed.title}</Title>
              <p className="by-lead">{t.closed.body}</p>
            </div>
          ) : (
            <>
              <div className="by-frame" data-screen={screen.name} inert={covered}>
                {screen.name === "attract" ? (
                  <Attract c={c} />
                ) : (
                  <>
                    <header className="by-status">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/images/buyon/logo.webp" alt="Buyon" />
                      <p>{t.place[m.venue]}</p>
                      {m.venue === "vending" || m.credit > 0 ? (
                        <p className="by-credit" data-on={m.credit > 0 || undefined}>
                          {t.credit} <strong>{c.money(m.credit)}</strong>
                        </p>
                      ) : null}
                    </header>
                    <div key={place} className={`by-view by-view--${screen.name}`}>
                      {screen.name === "home" ? <Home c={c} /> : null}
                      {screen.name === "category" ? <Category c={c} id={screen.id} /> : null}
                      {screen.name === "product" ? <ProductPage c={c} id={screen.id} /> : null}
                      {screen.name === "basket" ? <Basket c={c} /> : null}
                      {screen.name === "dispense" || screen.name === "done" ? <Delivery c={c} /> : null}
                    </div>
                    {wide && choosing ? <BasketRail c={c} /> : null}
                    {!wide && choosing ? (
                      <button
                        type="button"
                        className="by-bar"
                        disabled={count === 0}
                        onClick={() => dispatch({ type: "go", screen: { name: "basket" } })}
                      >
                        {count === 0 ? (
                          <>
                            <KioskIcon name="basket" />
                            <span>{t.emptyTitle}</span>
                          </>
                        ) : (
                          <>
                            <Thumbs lines={m.lines} />
                            <span className="by-bar__count">{countText(t, count)}</span>
                            <span className="by-bar__go">{t.checkout}</span>
                            <strong key={count}>{c.money(totalOf(config, m.lines))}</strong>
                            <Knob icon="next" />
                          </>
                        )}
                      </button>
                    ) : null}
                  </>
                )}
                <ul className="by-tools">
                  {tools.map(({ icon, name, on, run }) => (
                    <li key={icon}>
                      <button
                        type="button"
                        data-on={on || undefined}
                        disabled={screen.name === "dispense" && icon === "home"}
                        onClick={run}
                      >
                        <KioskIcon name={icon} />
                        {name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {payment ? (
                <PaymentSheet key={payment.status} c={c} payment={payment} />
              ) : panel === "access" ? (
                <AccessSheet c={c} pageLang={pageLang === "pt" ? "pt" : "en"} onClose={close} />
              ) : panel === "help" ? (
                <Sheet onClose={close}>
                  <SheetTitle>{t.help.title}</SheetTitle>
                  <ol className="by-steps">
                    {[...t.help.steps, t.help.last[m.venue]].map((line) => (
                      <li key={line} data-read>
                        {line}
                      </li>
                    ))}
                  </ol>
                  <p className="by-lead" role="status">
                    {called ? t.help.called : ""}
                  </p>
                  <div className="by-actions">
                    <button
                      type="button"
                      className="by-button by-button--quiet"
                      disabled={called}
                      onClick={() => {
                        setCalled(true);
                        say(t.help.called);
                      }}
                    >
                      {t.help.call}
                    </button>
                    <button type="button" className="by-button" data-back onClick={close}>
                      {t.sheet.close}
                    </button>
                  </div>
                </Sheet>
              ) : panel === "language" ? (
                <Sheet onClose={close}>
                  <SheetTitle>{t.tools.language}</SheetTitle>
                  <ul className="by-languages">
                    {KIOSK_LANGS.map((code) => (
                      <li key={code}>
                        <button
                          type="button"
                          lang={code}
                          aria-pressed={code === lang}
                          onClick={() => {
                            dispatch({ type: "prefs", prefs: { lang: code } });
                            close();
                          }}
                        >
                          {KIOSK_LANG_NAMES[code]}
                          {code === lang ? <KioskIcon name="check" /> : null}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button type="button" className="by-button by-button--quiet" data-back onClick={close}>
                    {t.sheet.close}
                  </button>
                </Sheet>
              ) : panel === "idle" ? (
                <Sheet onClose={close}>
                  <SheetTitle>{t.idle.title}</SheetTitle>
                  <p className="by-lead" data-lead>
                    {fill(t.idle.body, { n: leaveIn })}
                  </p>
                  <button type="button" className="by-button" data-back onClick={close}>
                    {t.idle.stay}
                  </button>
                </Sheet>
              ) : null}

              {prefs.voice ? (
                <div className="by-caption" aria-hidden="true">
                  <KioskIcon name="headphones" />
                  <p ref={caption} />
                </div>
              ) : null}
            </>
          )}
        </div>
        <p className="sr-only" role="status">
          {choosing ? summary : ""}
        </p>
      </section>
      <Keypad onKey={press} />
    </>
  );
}
