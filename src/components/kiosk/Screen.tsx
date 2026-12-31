"use client";

import { useEffect, useRef, type CSSProperties, type Dispatch, type SyntheticEvent } from "react";
import { fill, KIOSK_LANGS, KIOSK_TEXT, money, type KioskLang } from "@/content/kiosk/kiosk";
import { HEIGHT, placesOf, WIDTH, type Box } from "@/content/kiosk/plan";
import { PREF_IDS, type PrefId, type Prefs } from "@/content/kiosk/prefs";
import { countOf, dueOf, finished, METHODS, totalOf, type PerProduct, type Sale, type SaleAction } from "@/content/kiosk/sale";
import KioskIcon, { type KioskIconName } from "./KioskIcon";
import { Cross } from "./Wire";

export const MENU: readonly number[] = [0, 1, 2, 3];

const PREF_ICONS: Record<PrefId, KioskIconName> = {
  low: "reach",
  large: "text",
  contrast: "contrast",
  simple: "focus",
  left: "hand",
  calm: "clock",
  voice: "speech",
};

export type Panel = "adjust" | "help" | "time" | null;

type Props = {
  sale: Sale;
  send: Dispatch<SaleAction>;
  prices: PerProduct;
  /** The products in the order the operator gave them. */
  menu?: readonly number[];
  prefs: Prefs;
  onPref: (id: PrefId) => void;
  lang: KioskLang;
  onLang: (lang: KioskLang) => void;
  /** Colour behind the advert, chosen by the operator. Its text is always white. */
  tone?: string;
  /** Time left to choose or to answer. */
  clock: string;
  panel: Panel;
  onPanel: (panel: Panel) => void;
  /** Where the finger of the demonstration goes. */
  finger?: string | null;
  /** Says out loud what is touched. */
  say: (text: string) => void;
};

const place = ([x, y, w, h]: Box) => ({ "--x": x, "--y": y, "--w": w, "--h": h }) as CSSProperties;

/** The screen of the machine. Every block has its box in `plan.ts` and slides to the next one. */
export default function Screen({
  sale,
  send,
  prices,
  menu = MENU,
  prefs,
  onPref,
  lang,
  onLang,
  tone,
  clock,
  panel,
  onPanel,
  finger,
  say,
}: Props) {
  const t = KIOSK_TEXT[lang];
  const { view, basket, chosen } = sale;
  const rows = menu.filter((i) => basket[i] > 0);
  const places = placesOf({ view, chosen, rows, order: MENU.map((i) => menu.indexOf(i)) }, prefs);
  const due = dueOf(sale, prices);
  const count = countOf(sale);
  const done = finished(sale);
  const busy = sale.payment === "checking" || sale.payment === "unknown";
  const cash = (cents: number) => money(cents, lang);

  /** What every block has in common: its name, its box and whether it shows. */
  const block = (id: string, kind: string) => {
    const { box, shown } = places[id];
    return { className: "by-b", "data-id": id, "data-kind": kind, "data-hidden": !shown || undefined, style: place(box) };
  };

  const pay = sale.payment !== "ready" ? t[sale.payment] : due === 0 ? t.credit : t.tap[sale.method];
  const gone = sale.units.filter((unit) => unit.status !== "waiting").length;
  const stuck = sale.units.some((unit) => unit.status === "stuck");
  const coming = !done ? t.coming : stuck ? t.refunded : t.ready;
  const main: { icon?: KioskIconName; title: string; detail?: string; press?: () => void } = {
    start: { title: t.start, icon: "next" as const, press: () => send({ type: "start" }) },
    choose: count === 0 ? { title: t.empty } : { title: t.pay, detail: cash(totalOf(sale, prices)), icon: "basket" as const, press: () => send({ type: "checkout" }) },
    look: { title: t.add, icon: "plus" as const, press: () => send({ type: "add", product: chosen }) },
    pay: {
      ...pay,
      icon: sale.payment === "checking" ? ("clock" as const) : sale.payment === "ready" ? (sale.method === "coins" && due > 0 ? ("money" as const) : ("contactless" as const)) : ("alert" as const),
      press: busy ? undefined : () => send({ type: sale.method === "coins" && due > 0 ? "coin" : "tap" }),
    },
    collect: { ...coming, icon: done ? (stuck ? ("money" as const) : ("check" as const)) : ("below" as const) },
  }[view];
  const mainText = [main.title, main.detail ?? ""].map((text) =>
    fill(text, { due: cash(due), n: Math.min(gone + 1, sale.units.length), total: sale.units.length, credit: cash(sale.credit) }),
  );
  const title = view === "start" ? t.hello.title : view === "look" ? t.products[chosen].title : view === "choose" ? t.choose : t.basket;
  const other = view === "pay" ? t.keepShopping : view === "collect" ? t.taken : t.back;

  const tools: [KioskIconName, string, () => void, string?][] = [
    ["access", t.tools.adjust, () => onPanel(panel === "adjust" ? null : "adjust")],
    ["language", lang.toUpperCase(), () => onLang(KIOSK_LANGS[(KIOSK_LANGS.indexOf(lang) + 1) % KIOSK_LANGS.length]), fill(t.language, { name: t.name })],
    ["help", t.tools.help, () => onPanel(panel === "help" ? null : "help")],
    ["home", t.tools.home, () => (onPanel(null), send({ type: "home" }))],
  ];
  const target = finger ? places[finger] : undefined;

  const speak = (event: SyntheticEvent) => {
    const button = (event.target as Element).closest("button");
    if (button) say((button.getAttribute("aria-label") ?? button.innerText).replace(/\s+/g, " ").trim());
  };

  // Someone on a keyboard goes on from where they were when the button they pressed gives way to others
  const root = useRef<HTMLDivElement>(null);
  const pressed = useRef<string | null>(null);
  useEffect(() => {
    const active = document.activeElement;
    const inside = root.current?.contains(active) && !active?.closest("[data-hidden], :disabled");
    if (pressed.current === null || panel || inside || (active !== document.body && !root.current?.contains(active))) return;
    const same = `[data-id="${pressed.current.replace("pic", "act")}"]`;
    for (const id of [`div${same} button:last-of-type`, '[data-id="main"]', '[data-id="other"]', `[data-id="act-${menu[0]}"] button`]) {
      const next = root.current?.querySelector<HTMLButtonElement>(id);
      if (next && !next.disabled && !next.closest("[data-hidden]")) return next.focus();
    }
  }, [sale, panel, menu]);
  useEffect(() => {
    const leave = () => (pressed.current = null);
    document.addEventListener("pointerdown", leave);
    return () => document.removeEventListener("pointerdown", leave);
  }, []);

  return (
    <div
      ref={root}
      className="by-screen"
      lang={lang}
      data-view={view}
      data-large={prefs.large || undefined}
      data-contrast={prefs.contrast || undefined}
      data-simple={prefs.simple || undefined}
      data-left={prefs.left || undefined}
      data-low={prefs.low || undefined}
      data-dark={sale.dark || undefined}
      style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
      onFocus={speak}
      onClick={speak}
      onKeyDown={(event) => (pressed.current = (event.target as Element).closest<HTMLElement>("[data-id]")?.dataset.id ?? "")}
    >
      <div inert={panel !== null}>
        <div {...block("ad", "ad")} style={{ ...place(places.ad.box), "--tone": tone } as CSSProperties}>
          <strong>{t.ad}</strong>
          <span>
            <Cross />
          </span>
        </div>
        <p {...block("title", "title")}>
          <span key={title}>{title}</span>
          {view === "choose" ? <small>{clock}</small> : null}
        </p>
        <p {...block("price", "price")}>{cash(prices[chosen])}</p>
        <p {...block("lede", "lede")}>{view === "start" ? t.hello.detail : t.products[chosen].detail}</p>

        {MENU.map((i) => {
          const name = t.products[i].title;
          const units = sale.units.filter((unit) => unit.product === i);
          const status = units.some((unit) => unit.status === "stuck") ? "stuck" : units.some((unit) => unit.status === "waiting") ? "waiting" : "out";
          return [
            <button
              key={`pic-${i}`}
              type="button"
              {...block(`pic-${i}`, "picture")}
              disabled={view !== "choose"}
              aria-label={fill(t.see, { product: name })}
              onClick={() => send({ type: "see", product: i })}
            >
              <Cross />
            </button>,
            <p key={`name-${i}`} {...block(`name-${i}`, "name")}>
              {(view === "pay" || view === "collect") && basket[i] > 1 ? `${basket[i]} × ` : ""}
              {name}
            </p>,
            <div key={`act-${i}`} {...block(`act-${i}`, view === "choose" ? "act" : "amount")} data-on={(view === "choose" && basket[i] > 0) || undefined}>
              {view === "collect" ? (
                <span data-status={status}>{t.status[status]}</span>
              ) : view !== "choose" ? (
                cash(basket[i] * prices[i])
              ) : basket[i] === 0 ? (
                <button key="price" type="button" aria-label={fill(t.one, { product: name, price: cash(prices[i]) })} onClick={() => send({ type: "add", product: i })}>
                  <span>{cash(prices[i])}</span>
                  <KioskIcon name="plus" />
                </button>
              ) : (
                <>
                  <button key="less" type="button" aria-label={fill(t.less, { product: name })} onClick={() => send({ type: "remove", product: i })}>
                    <KioskIcon name="minus" />
                  </button>
                  <output>{basket[i]}</output>
                  <button key="more" type="button" aria-label={fill(t.more, { product: name })} onClick={() => send({ type: "add", product: i })}>
                    <KioskIcon name="plus" />
                  </button>
                </>
              )}
            </div>,
          ];
        })}

        {METHODS.map((method, i) => (
          <button
            key={method}
            type="button"
            {...block(`method-${i}`, "button")}
            aria-pressed={sale.method === method}
            disabled={busy}
            onClick={() => send({ type: "method", method })}
          >
            {t.methods[method]}
          </button>
        ))}
        <button
          type="button"
          {...block("main", "main")}
          data-state={view === "pay" ? sale.payment : undefined}
          disabled={!main.press}
          aria-live="polite"
          onClick={main.press}
        >
          {main.icon ? <KioskIcon key={main.icon} name={main.icon} /> : null}
          <span>
            <strong>{mainText[0]}</strong>
            {mainText[1] ? <small>{mainText[1]}</small> : null}
          </span>
        </button>
        <button
          type="button"
          {...block("other", "button")}
          disabled={busy || (view === "collect" && !done)}
          onClick={() => send({ type: view === "collect" ? "collect" : "back" })}
        >
          {other}
        </button>
      </div>

      {tools.map(([icon, name, press, label], i) => (
        <button key={icon} type="button" {...block(`tool-${i}`, "tool")} aria-label={label} aria-expanded={i === 0 || i === 2 ? panel === (i ? "help" : "adjust") : undefined} onClick={press}>
          <KioskIcon name={icon} />
          {name}
        </button>
      ))}

      {panel ? (
        <div className="by-panel" role="group" aria-label={panel === "adjust" ? t.tools.adjust : panel === "help" ? t.help.title : t.time.title}>
          {panel === "adjust" ? (
            <ul>
              {PREF_IDS.map((id) => (
                <li key={id}>
                  <button type="button" role="switch" aria-checked={prefs[id]} onClick={() => onPref(id)}>
                    <KioskIcon name={PREF_ICONS[id]} />
                    {t.prefs[id]}
                    <i />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p>
              <strong>{t[panel].title}</strong>
              {t[panel].detail}
              {panel === "time" ? <span>{clock}</span> : null}
            </p>
          )}
          <button type="button" className="by-panel__close" onClick={() => onPanel(null)}>
            {panel === "time" ? t.yes : t.close}
          </button>
        </div>
      ) : null}

      {sale.dark ? <p className="by-screen__dark">{t.dark}</p> : null}
      {target?.shown ? (
        <span className="by-finger" style={place(target.box)}>
          <i key={`${view}-${finger}-${count}-${sale.payment}`} />
        </span>
      ) : null}
    </div>
  );
}
