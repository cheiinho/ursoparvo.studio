"use client";

import { useEffect, useId, useRef, useState, type Dispatch, type ReactNode } from "react";
import { fill } from "@/components/case/fill";
import {
  euros,
  KIOSK_LANG_NAMES,
  KIOSK_LANGS,
  KIOSK_TEXT,
  type KioskLang,
  type KioskText,
} from "@/content/buyon/kiosk";
import {
  available,
  CATEGORIES,
  comboDiscount,
  CREAM_PRICE,
  dueOf,
  FILTERS,
  linePrice,
  MAX_SUGAR,
  priceOf,
  PRODUCTS,
  productsIn,
  suggestions,
  totalOf,
  unitsOf,
  type Action,
  type CategoryId,
  type Extras,
  type Filter,
  type Line,
  type Machine,
  type Method,
  type ProductId,
} from "@/content/buyon/machine";
import KioskIcon, { type KioskIconName } from "./KioskIcon";

const IDLE_MS = 60_000;
const LEAVE_MS = 20_000;
const LOW_STOCK = 3;
const METHODS: Method[] = ["card", "mbway", "alipay", "money", "voucher"];

type Props = {
  machine: Machine;
  dispatch: Dispatch<Action>;
  lang: KioskLang;
  onLang: (lang: KioskLang) => void;
};

/** What every part of the screen needs. */
type Ctx = {
  m: Machine;
  dispatch: Dispatch<Action>;
  t: KioskText;
  lang: KioskLang;
  money: (cents: number) => string;
};

const countText = (t: KioskText, n: number) => (n === 1 ? t.item : fill(t.items, { n }));

function Photo({ id }: { id: ProductId }) {
  // Small local files at a fixed place: the optimiser has nothing to add
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="by-photo" src={`/images/buyon/${PRODUCTS[id].image}.webp`} alt="" draggable={false} />;
}

function Price({ c, id }: { c: Ctx; id: ProductId }) {
  const sold = c.m.config.products[id];
  return (
    <span className="by-price">
      {c.money(priceOf(c.m.config, id))}
      {sold.offer ? <s>{c.money(sold.price)}</s> : null}
    </span>
  );
}

function Tile({ c, id, wide = false }: { c: Ctx; id: ProductId; wide?: boolean }) {
  const { name } = c.t.products[id];
  const left = c.m.stock[id];
  const free = available(c.m, id);
  const badge =
    left === 0
      ? null
      : left < LOW_STOCK && !wide
        ? fill(c.t.lastOnes, { n: left })
        : c.m.config.products[id].offer
          ? c.t.offer
          : null;
  return (
    <li className={`by-tile ${wide ? "by-tile--wide" : ""}`} data-out={left === 0 || undefined}>
      <Photo id={id} />
      <div className="by-tile__text">
        <button
          type="button"
          className="by-tile__open"
          onClick={() => c.dispatch({ type: "go", screen: { name: "product", id } })}
        >
          {name}
        </button>
        {left > 0 ? <Price c={c} id={id} /> : <span className="by-price">{c.t.soldOut}</span>}
      </div>
      {badge ? <span className="by-badge">{badge}</span> : null}
      <button
        type="button"
        className="by-round by-tile__add"
        aria-label={fill(c.t.add, { product: name })}
        disabled={free < 1}
        hidden={left === 0}
        onClick={() => c.dispatch({ type: "add", id })}
      >
        <KioskIcon name="plus" />
      </button>
    </li>
  );
}

function Categories({ c }: { c: Ctx }) {
  return (
    <ul className="by-categories">
      {CATEGORIES.map((id) => (
        <li key={id}>
          <button
            type="button"
            onClick={() => c.dispatch({ type: "go", screen: { name: "category", id } })}
          >
            <KioskIcon name={id} />
            {c.t.categories[id]}
          </button>
        </li>
      ))}
    </ul>
  );
}

function Title({ children }: { children: ReactNode }) {
  return (
    <h3 className="by-title" tabIndex={-1} data-screen-title>
      {children}
    </h3>
  );
}

function Home({ c }: { c: Ctx }) {
  const { blocks, banner, products } = c.m.config;
  const sold = (ids: ProductId[]) => ids.filter((id) => products[id].on);
  const block = {
    categories: () => <Categories c={c} />,
    banner: () => (
      <div className={`by-banner by-banner--${banner}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/buyon/${banner === "joker" ? "banner-joker" : "campaign-music"}.webp`}
          alt={c.t.banners[banner]}
        />
      </div>
    ),
    popular: () => (
      <section>
        <h4 className="by-heading">{c.t.popular}</h4>
        <ul className="by-row by-row--4">
          {sold(["cola", "water", "espresso", "iceTea"]).map((id) => (
            <Tile key={id} c={c} id={id} />
          ))}
        </ul>
      </section>
    ),
    snacks: () => (
      <section>
        <h4 className="by-heading">{c.t.snacks}</h4>
        <ul className="by-row by-row--3">
          {sold(["vinegar", "cheese", "ketchup"]).map((id) => (
            <Tile key={id} c={c} id={id} wide />
          ))}
        </ul>
      </section>
    ),
  };
  return (
    <>
      <Title>{c.t.greeting}</Title>
      {blocks.map(({ id, on }) => (on ? <div key={id}>{block[id]()}</div> : null))}
    </>
  );
}

function Back({ c, to }: { c: Ctx; to: CategoryId | null }) {
  return (
    <button
      type="button"
      className="by-round by-back"
      aria-label={c.t.back}
      onClick={() =>
        c.dispatch({ type: "go", screen: to ? { name: "category", id: to } : { name: "home" } })
      }
    >
      <KioskIcon name="back" />
    </button>
  );
}

function Category({ c, id }: { c: Ctx; id: CategoryId }) {
  const [filters, setFilters] = useState<Filter[]>([]);
  const found = productsIn(c.m.config, id, filters);
  return (
    <>
      <div className="by-head">
        <Back c={c} to={null} />
        <Title>{c.t.categories[id]}</Title>
      </div>
      <div className="by-tabs" role="group" aria-label={c.t.filterLabel}>
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className="by-chip"
            aria-pressed={filters.includes(filter)}
            onClick={() =>
              setFilters((all) =>
                all.includes(filter) ? all.filter((f) => f !== filter) : [...all, filter],
              )
            }
          >
            {c.t.filters[filter]}
          </button>
        ))}
      </div>
      {found.length > 0 ? (
        <ul className="by-row by-row--3 by-grid">
          {found.map((product) => (
            <Tile key={product} c={c} id={product} />
          ))}
        </ul>
      ) : (
        <p className="by-note" role="status">
          {c.t.noResults}
        </p>
      )}
      <section>
        <h4 className="by-heading">{c.t.goesWith}</h4>
        <ul className="by-row by-row--3">
          {suggestions(c.m, 9)
            .filter((product) => !productsIn(c.m.config, id).includes(product))
            .slice(0, 3)
            .map((product) => (
              <Tile key={product} c={c} id={product} wide />
            ))}
        </ul>
      </section>
    </>
  );
}

function ProductPage({ c, id }: { c: Ctx; id: ProductId }) {
  const [extras, setExtras] = useState<Extras>({ sugar: 2, cream: false });
  const { category, slot } = PRODUCTS[id];
  const coffee = category === "coffee";
  const text = c.t.products[id];
  const free = available(c.m, id) > 0;
  const add = () => c.dispatch({ type: "add", id, extras: coffee ? extras : undefined });
  const sweeten = (by: number) =>
    setExtras((e) => ({ ...e, sugar: Math.min(MAX_SUGAR, Math.max(0, e.sugar + by)) }));

  return (
    <>
      <div className="by-head">
        <Back c={c} to={category} />
        <p className="by-crumb">{c.t.categories[category]}</p>
      </div>
      <div className="by-product">
        <div className="by-product__photo">
          <Photo id={id} />
          {c.m.config.products[id].offer ? <span className="by-badge">{c.t.offer}</span> : null}
        </div>
        <div className="by-product__text">
          <Title>{text.name}</Title>
          <p>{text.detail}</p>
          {slot ? <p>{fill(c.t.slot, { slot })}</p> : null}
          <p className="by-product__price">
            <Price c={c} id={id} />
          </p>
        </div>
      </div>
      {coffee ? (
        <div className="by-options">
          <div className="by-option" role="group" aria-label={c.t.sugar}>
            <span>{c.t.sugar}</span>
            <span className="by-sugar" role="status" aria-label={`${c.t.sugar}: ${extras.sugar}/${MAX_SUGAR}`}>
              {Array.from({ length: MAX_SUGAR }, (_, i) => (
                <i key={i} data-on={i < extras.sugar || undefined} />
              ))}
            </span>
            <button
              type="button"
              className="by-round"
              aria-label={c.t.less}
              disabled={extras.sugar === 0}
              onClick={() => sweeten(-1)}
            >
              <KioskIcon name="minus" />
            </button>
            <button
              type="button"
              className="by-round"
              aria-label={c.t.more}
              disabled={extras.sugar === MAX_SUGAR}
              onClick={() => sweeten(1)}
            >
              <KioskIcon name="plus" />
            </button>
          </div>
          <button
            type="button"
            className="by-option by-option--toggle"
            aria-pressed={extras.cream}
            onClick={() => setExtras((e) => ({ ...e, cream: !e.cream }))}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/buyon/cream.webp" alt="" />
            <span>{c.t.cream}</span>
            <span>+ {c.money(CREAM_PRICE)}</span>
            <span className="by-tick">{extras.cream ? <KioskIcon name="check" /> : <KioskIcon name="plus" />}</span>
          </button>
        </div>
      ) : null}
      <div className="by-actions">
        <button type="button" className="by-button by-button--quiet" disabled={!free} onClick={add}>
          {free ? c.t.addToBasket : c.t.soldOut}
        </button>
        <button
          type="button"
          className="by-button"
          disabled={!free}
          onClick={() => {
            add();
            c.dispatch({ type: "go", screen: { name: "basket" } });
          }}
        >
          {c.t.buyNow}
        </button>
      </div>
      <section>
        <h4 className="by-heading">{c.t.goesWith}</h4>
        <ul className="by-row by-row--3">
          {suggestions(c.m, 9)
            .filter((other) => other !== id && PRODUCTS[other].category !== category)
            .slice(0, 3)
            .map((other) => (
              <Tile key={other} c={c} id={other} />
            ))}
        </ul>
      </section>
    </>
  );
}

function extrasText(c: Ctx, { extras }: Line) {
  if (!extras) return null;
  return `${c.t.sugar} ${extras.sugar}/${MAX_SUGAR}${extras.cream ? ` · ${c.t.cream}` : ""}`;
}

function MethodName({ c, method }: { c: Ctx; method: Method }) {
  if (method !== "mbway" && method !== "alipay") {
    return (
      <>
        <KioskIcon name={method} />
        {c.t.methods[method]}
      </>
    );
  }
  const dark = c.m.config.theme === "dark" ? "-dark" : "";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={`by-brand by-brand--${method}`} src={`/images/buyon/${method}${dark}.svg`} alt={c.t.methods[method]} />
  );
}

function Basket({ c }: { c: Ctx }) {
  const { m, t, money, dispatch } = c;
  const due = dueOf(m);
  const total = totalOf(m.config, m.lines);
  const discount = comboDiscount(m.config, m.lines);

  if (m.lines.length === 0) {
    return (
      <div className="by-empty">
        <KioskIcon name="basket" />
        <Title>{t.emptyTitle}</Title>
        <p>{t.emptyBody}</p>
        <button
          type="button"
          className="by-button"
          onClick={() => dispatch({ type: "go", screen: { name: "home" } })}
        >
          {t.browse}
        </button>
      </div>
    );
  }

  return (
    <div className="by-basket">
      <div className="by-head">
        <Back c={c} to={null} />
        <Title>{t.basket}</Title>
        <button type="button" className="by-link" onClick={() => dispatch({ type: "clear" })}>
          {t.clear}
        </button>
      </div>
      {/* Scrolls by itself, so the ways to pay never leave their place */}
      <div className="by-lines" tabIndex={0} role="region" aria-label={t.basket}>
        <ul>
          {m.lines.map((line) => {
            const { name } = t.products[line.id];
            return (
              <li key={line.key}>
                <Photo id={line.id} />
                <div className="by-lines__text">
                  <p>{name}</p>
                  <p>{extrasText(c, line) ?? money(linePrice(m.config, line))}</p>
                </div>
                <div className="by-quantity" role="group" aria-label={name}>
                  <button
                    type="button"
                    className="by-round"
                    aria-label={fill(t.removeOne, { product: name })}
                    onClick={() => dispatch({ type: "quantity", key: line.key, by: -1 })}
                  >
                    <KioskIcon name={line.qty === 1 ? "bin" : "minus"} />
                  </button>
                  <span>{line.qty}</span>
                  <button
                    type="button"
                    className="by-round"
                    aria-label={fill(t.addOne, { product: name })}
                    disabled={available(m, line.id) < 1}
                    onClick={() => dispatch({ type: "quantity", key: line.key, by: 1 })}
                  >
                    <KioskIcon name="plus" />
                  </button>
                </div>
                <p className="by-lines__sum">{money(linePrice(m.config, line) * line.qty)}</p>
              </li>
            );
          })}
        </ul>
        <h4 className="by-heading">{t.goesWith}</h4>
        <ul className="by-row by-row--3">
          {suggestions(m, 3).map((id) => (
            <Tile key={id} c={c} id={id} wide />
          ))}
        </ul>
      </div>

      <div className="by-pay">
        <dl className="by-bill">
          {discount > 0 ? (
            <div data-good>
              <dt>{t.combo}</dt>
              <dd>−{money(discount)}</dd>
            </div>
          ) : null}
          {m.credit > 0 ? (
            <div>
              <dt>{t.creditUsed}</dt>
              <dd>−{money(Math.min(m.credit, total))}</dd>
            </div>
          ) : null}
          <div className="by-bill__due">
            <dt>{t.toPay}</dt>
            <dd>{money(due)}</dd>
          </div>
        </dl>
        {due === 0 ? (
          <button type="button" className="by-button" onClick={() => dispatch({ type: "payWithCredit" })}>
            {t.payWithCredit}
          </button>
        ) : (
          <>
            <h4 className="by-pay__title">{t.payWith}</h4>
            <ul className="by-methods">
              {METHODS.map((method) => (
                <li key={method}>
                  <button type="button" onClick={() => dispatch({ type: "pay", method })}>
                    <MethodName c={c} method={method} />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

const UNIT_ICONS: Record<Machine["units"][number]["status"], KioskIconName | null> = {
  waiting: null,
  out: "check",
  stuck: "alert",
};

function Delivery({ c }: { c: Ctx }) {
  const { m, t, money, dispatch } = c;
  const done = m.screen.name === "done";
  const refund = m.units.reduce((sum, u) => sum + (u.status === "stuck" ? u.refund : 0), 0);
  return (
    <div className="by-delivery">
      <Title>{done ? t.done : t.delivering}</Title>
      <p className="by-lead">{done ? t.doneBody : t.deliveringBody}</p>
      <ul className="by-units">
        {m.units.map((unit, index) => {
          const icon = UNIT_ICONS[unit.status];
          return (
            <li key={index} data-status={unit.status}>
              <Photo id={unit.id} />
              <div>
                <p>{t.products[unit.id].name}</p>
                <p>{t.status[unit.status]}</p>
              </div>
              <span className="by-units__mark">{icon ? <KioskIcon name={icon} /> : null}</span>
            </li>
          );
        })}
      </ul>
      {refund > 0 ? (
        <p className="by-alert">
          <KioskIcon name="alert" />
          {fill(t.refunded, { amount: money(refund) })}
        </p>
      ) : null}
      {done && m.credit > 0 ? (
        <p className="by-lead">{fill(t.creditLeft, { amount: money(m.credit) })}</p>
      ) : null}
      {done ? (
        <div className="by-actions">
          <button
            type="button"
            className="by-button by-button--quiet"
            onClick={() => dispatch({ type: "go", screen: { name: "home" } })}
          >
            {t.another}
          </button>
          <button type="button" className="by-button" onClick={() => dispatch({ type: "leave" })}>
            {t.finish}
          </button>
        </div>
      ) : null}
    </div>
  );
}

/** A panel from the bottom of the screen, where hands already are. */
function Sheet({ onClose, children }: { onClose?: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const label = useId();
  useEffect(() => {
    const heading = ref.current?.querySelector<HTMLElement>("h3");
    if (!heading) return;
    heading.id = label;
    heading.focus({ preventScroll: true });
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

function PaymentSheet({ c, payment }: { c: Ctx; payment: NonNullable<Machine["payment"]> }) {
  const { m, t, money, dispatch } = c;
  const { method, status } = payment;
  const due = dueOf(m);
  const cancel = () => dispatch({ type: "cancelPayment" });
  const coins = method === "money" || method === "voucher";
  const wait =
    method === "card" ? t.sheet.card : method === "money" ? t.sheet.money : method === "voucher" ? t.sheet.voucher : t.sheet.phone;

  return (
    <Sheet onClose={cancel}>
      <span className="by-sheet__icon" data-status={status}>
        <KioskIcon
          name={status === "refused" ? "alert" : coins ? method : method === "card" ? "contactless" : "phone"}
        />
      </span>
      <h3 className="by-title" tabIndex={-1} aria-live="polite">
        {status === "checking"
          ? t.sheet.checking
          : status === "refused"
            ? t.sheet.refused
            : due === 0
              ? t.sheet.enough
              : wait}
      </h3>
      <p className="by-sheet__amount" aria-live="polite">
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

function Attract({ c }: { c: Ctx }) {
  const { campaign } = c.m.config;
  return (
    <div className={`by-attract by-attract--${campaign}`}>
      <button
        type="button"
        className="by-attract__start"
        onClick={() => c.dispatch({ type: "go", screen: { name: "home" } })}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/buyon/${campaign === "pepsi" ? "campaign-pepsi" : "logo"}.webp`} alt="" />
        <span>
          <KioskIcon name="touch" />
          {c.t.start}
        </span>
      </button>
      <div className="by-attract__menu">
        <p className="by-title">{c.t.greeting}</p>
        <Categories c={c} />
      </div>
    </div>
  );
}

type Panel = "help" | "language" | "idle" | null;

export default function Kiosk({ machine: m, dispatch, lang, onLang }: Props) {
  const t = KIOSK_TEXT[lang];
  const c: Ctx = { m, dispatch, t, lang, money: (cents) => euros(cents, lang) };
  const [panel, setPanel] = useState<Panel>(null);
  const [low, setLow] = useState(false);
  const root = useRef<HTMLElement>(null);
  const { screen, config, payment } = m;
  const place = "id" in screen ? `${screen.name}-${screen.id}` : screen.name;
  const count = unitsOf(m.lines);
  const total = totalOf(config, m.lines);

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

  // Nobody there: ask first, then clear the basket for the next person.
  const [touched, setTouched] = useState(0);
  const watched = screen.name !== "attract" && screen.name !== "dispense" && !payment && config.service;
  useEffect(() => {
    if (!watched || panel === "idle") return;
    const timer = setTimeout(() => setPanel("idle"), IDLE_MS);
    return () => clearTimeout(timer);
  }, [watched, panel, touched, m]);
  useEffect(() => {
    if (panel !== "idle") return;
    const timer = setTimeout(() => {
      setPanel(null);
      dispatch({ type: "leave" });
    }, LEAVE_MS);
    return () => clearTimeout(timer);
  }, [panel, dispatch]);

  const close = () => setPanel(null);
  const go = (next: Parameters<typeof dispatch>[0]) => {
    close();
    dispatch(next);
  };
  const covered = Boolean(panel || payment) && config.service;
  const busy = screen.name === "dispense";

  const tools: { icon: KioskIconName; name: string; pressed?: boolean; run: () => void }[] = [
    { icon: "home", name: t.tools.home, run: () => go({ type: "go", screen: { name: "home" } }) },
    {
      icon: "offers",
      name: t.tools.offers,
      run: () => go({ type: "go", screen: { name: "category", id: "offers" } }),
    },
    { icon: "help", name: t.tools.help, run: () => setPanel("help") },
    { icon: "language", name: t.tools.language, run: () => setPanel("language") },
    { icon: "reach", name: t.tools.reach, pressed: low, run: () => setLow((on) => !on) },
  ];

  return (
    <section
      ref={root}
      className="by-screen"
      lang={lang}
      aria-label={t.name}
      data-theme={config.theme}
      onPointerDown={() => setTouched((n) => n + 1)}
      onKeyDown={() => setTouched((n) => n + 1)}
    >
      <div className="by-stage" data-low={low || undefined}>
        {!config.service ? (
          <div className="by-closed">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/buyon/logo.webp" alt="Buyon" />
            <Title>{t.closed.title}</Title>
            <p className="by-lead">{t.closed.body}</p>
          </div>
        ) : (
          <>
            <div className="by-frame" inert={covered}>
              {screen.name === "attract" ? (
                <Attract c={c} />
              ) : (
                <>
                  <header className="by-status">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/buyon/operator.webp" alt="AEV Vending" />
                    <p>{t.machine}</p>
                    <p className="by-credit" data-on={m.credit > 0 || undefined}>
                      {t.credit} <strong>{c.money(m.credit)}</strong>
                    </p>
                  </header>
                  <div key={place} className={`by-view by-view--${screen.name}`}>
                    {screen.name === "home" ? <Home c={c} /> : null}
                    {screen.name === "category" ? <Category c={c} id={screen.id} /> : null}
                    {screen.name === "product" ? <ProductPage c={c} id={screen.id} /> : null}
                    {screen.name === "basket" ? <Basket c={c} /> : null}
                    {screen.name === "dispense" || screen.name === "done" ? <Delivery c={c} /> : null}
                  </div>
                  {count > 0 && screen.name !== "basket" ? (
                    <button
                      type="button"
                      className="by-bar"
                      onClick={() => dispatch({ type: "go", screen: { name: "basket" } })}
                    >
                      <KioskIcon name="basket" />
                      <span>{countText(t, count)}</span>
                      <strong>{c.money(total)}</strong>
                      <span className="by-bar__go">
                        {t.checkout}
                        <KioskIcon name="next" />
                      </span>
                    </button>
                  ) : null}
                </>
              )}
              <ul className="by-tools">
                {tools.map(({ icon, name, pressed, run }) => (
                  <li key={icon}>
                    <button type="button" aria-pressed={pressed} disabled={busy} onClick={run}>
                      <KioskIcon name={icon} />
                      {name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {payment ? (
              <PaymentSheet key={payment.status} c={c} payment={payment} />
            ) : panel === "help" ? (
              <Sheet onClose={close}>
                <h3 className="by-title" tabIndex={-1}>
                  {t.help.title}
                </h3>
                <ol className="by-steps">
                  {t.help.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p className="by-lead">{t.help.note}</p>
                <button type="button" className="by-button" onClick={close}>
                  {t.sheet.close}
                </button>
              </Sheet>
            ) : panel === "language" ? (
              <Sheet onClose={close}>
                <h3 className="by-title" tabIndex={-1}>
                  {t.tools.language}
                </h3>
                <ul className="by-languages">
                  {KIOSK_LANGS.map((code) => (
                    <li key={code}>
                      <button
                        type="button"
                        lang={code}
                        aria-pressed={code === lang}
                        onClick={() => {
                          onLang(code);
                          close();
                        }}
                      >
                        {KIOSK_LANG_NAMES[code]}
                        {code === lang ? <KioskIcon name="check" /> : null}
                      </button>
                    </li>
                  ))}
                </ul>
                <button type="button" className="by-button by-button--quiet" onClick={close}>
                  {t.sheet.close}
                </button>
              </Sheet>
            ) : panel === "idle" ? (
              <Sheet onClose={close}>
                <h3 className="by-title" tabIndex={-1}>
                  {t.idle.title}
                </h3>
                <p className="by-lead">{t.idle.body}</p>
                <button type="button" className="by-button" onClick={close}>
                  {t.idle.stay}
                </button>
              </Sheet>
            ) : null}
          </>
        )}
      </div>
      <p className="sr-only" role="status">
        {count > 0 && screen.name !== "basket"
          ? `${t.basket}: ${countText(t, count)}, ${c.money(total)}`
          : ""}
      </p>
    </section>
  );
}
