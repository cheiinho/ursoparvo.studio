"use client";

import { useId, useState, type Dispatch, type ReactNode } from "react";
import { fill } from "@/components/case/fill";
import { campaignFor, type Spot } from "@/content/kiosk/campaigns";
import { textOf, type KioskLang, type KioskText } from "@/content/kiosk/kiosk";
import {
  available,
  comboDiscount,
  CREAM_PRICE,
  dueOf,
  linePrice,
  MAX_SUGAR,
  priceOf,
  PRODUCTS,
  popularIn,
  productsIn,
  shelfOf,
  suggestions,
  totalOf,
  unitsOf,
  VENUE,
  type Action,
  type CategoryId,
  type Extras,
  type Filter,
  type Line,
  type Machine,
  type ProductId,
} from "@/content/kiosk/machine";
import Ad from "./Ad";
import KioskIcon, { type KioskIconName } from "./KioskIcon";
import Cabinet from "./Cabinet";
import Photo, { Ledge, Lit, litBy } from "./Photo";

const LOW_STOCK = 3;

/** What every part of the screen needs. */
export type Ctx = {
  m: Machine;
  dispatch: Dispatch<Action>;
  t: KioskText;
  lang: KioskLang;
  money: (cents: number) => string;
};

export const countText = (t: KioskText, n: number) => (n === 1 ? t.item : fill(t.items, { n }));

const offerText = (c: Ctx, id: ProductId) => fill(c.t.offer, { n: c.m.config.products[id].off });

function Price({ c, id }: { c: Ctx; id: ProductId }) {
  const sold = c.m.config.products[id];
  return (
    <span className="by-price">
      {c.money(priceOf(c.m.config, id))}
      {sold.offer ? <s>{c.money(sold.price)}</s> : null}
    </span>
  );
}

/** The round end of a pill: where it is going, or what it does. */
export function Knob({ icon }: { icon: KioskIconName }) {
  return (
    <span className="by-knob">
      <KioskIcon name={icon} />
    </span>
  );
}

export function Switch({ on }: { on: boolean }) {
  return <i className="by-switch">{on ? <KioskIcon name="check" /> : null}</i>;
}

/** What is in the basket, seen and not read. */
export function Thumbs({ c, max = 4 }: { c: Ctx; max?: number }) {
  return (
    <span className="by-thumbs" aria-hidden="true">
      {c.m.lines.slice(-max).map((line) => (
        <span key={line.key}>
          <Photo config={c.m.config} id={line.id} />
        </span>
      ))}
    </span>
  );
}

/**
 * The price is the button. One touch switches it on, and it becomes the counter,
 * so changing your mind never takes a trip to the basket.
 */
function Buy({ c, id, price }: { c: Ctx; id: ProductId; price: string }) {
  const { m, t, money, dispatch } = c;
  const { name } = textOf(m.config, t, id);
  const lines = m.lines.filter((l) => l.id === id);
  const count = unitsOf(lines);
  const last = lines.at(-1);
  const amount = money(priceOf(m.config, id));
  return (
    <div className="by-buy" data-on={count > 0 || undefined} role="group" aria-label={name}>
      {last ? (
        <button
          key="less"
          type="button"
          aria-label={fill(t.removeOne, { product: name })}
          onClick={({ currentTarget }) => {
            // This button leaves with the last one, so whoever is on it moves to the next
            if (count === 1) currentTarget.parentElement?.querySelector<HTMLElement>(".by-buy__add")?.focus();
            dispatch({ type: "quantity", key: last.key, by: -1 });
          }}
        >
          <KioskIcon name="minus" />
        </button>
      ) : null}
      {last ? <b key={count}>{count}</b> : <span id={price}>{amount}</span>}
      <button
        key="more"
        type="button"
        className="by-buy__add"
        aria-label={last ? fill(t.addOne, { product: name }) : `${fill(t.add, { product: name })}, ${amount}`}
        disabled={available(m, id) < 1}
        onClick={() =>
          dispatch(last ? { type: "quantity", key: last.key, by: 1 } : { type: "add", id })
        }
      >
        <KioskIcon name="plus" />
      </button>
    </div>
  );
}

/** What is still on the shelf. The last one stays in sight, even once it is in the basket. */
const behindGlass = (c: Ctx, id: ProductId) => (PRODUCTS[id].slot ? Math.max(1, available(c.m, id)) : 1);

export function Tile({ c, id, wide = false, lead = false }: { c: Ctx; id: ProductId; wide?: boolean; lead?: boolean }) {
  const { name, detail } = textOf(c.m.config, c.t, id);
  const price = useId();
  const left = c.m.stock[id];
  const chosen = c.m.lines.some((l) => l.id === id);
  const shelved = c.m.venue === "vending" && !wide;
  const badge =
    left === 0 || wide
      ? null
      : left < LOW_STOCK
        ? fill(c.t.lastOnes, { n: left })
        : c.m.config.products[id].offer
          ? offerText(c, id)
          : id === "fresh"
            ? c.t.fresh
            : null;
  return (
    <li
      className={`by-tile ${wide ? "by-tile--wide" : ""} ${lead ? "by-tile--lead" : ""}`}
      data-out={left === 0 || undefined}
      style={litBy(c.m.config, id)}
    >
      <Lit config={c.m.config} id={id} left={shelved ? behindGlass(c, id) : 1} />
      {shelved ? <Ledge id={id} /> : null}
      <div className="by-tile__text">
        <button
          type="button"
          className="by-tile__open"
          aria-describedby={price}
          onClick={() => c.dispatch({ type: "go", screen: { name: "product", id } })}
        >
          {name}
        </button>
        {lead ? <p className="by-tile__detail">{detail}</p> : null}
        {/* This line keeps its place, so nothing moves under the finger */}
        <small id={chosen ? price : undefined}>
          {left === 0 ? null : chosen ? (
            c.money(priceOf(c.m.config, id))
          ) : c.m.config.products[id].offer ? (
            <s>{c.money(c.m.config.products[id].price)}</s>
          ) : null}
        </small>
        {left > 0 ? (
          <Buy c={c} id={id} price={price} />
        ) : (
          <span className="by-buy by-buy--out" id={price}>
            {c.t.soldOut}
          </span>
        )}
      </div>
      {badge ? <span className="by-badge">{badge}</span> : null}
    </li>
  );
}

function Categories({ c, pictures = false }: { c: Ctx; pictures?: boolean }) {
  return (
    <ul className="by-categories">
      {VENUE[c.m.venue].categories.map((id) => (
        <li key={id}>
          <button
            type="button"
            onClick={() => c.dispatch({ type: "go", screen: { name: "category", id } })}
          >
            {pictures ? (
              <Lit config={c.m.config} id={productsIn(c.m, id)[0] ?? VENUE[c.m.venue].popular[0]} />
            ) : null}
            {c.t.categories[id]}
          </button>
        </li>
      ))}
    </ul>
  );
}

export function Title({ children }: { children: ReactNode }) {
  return (
    <h3 className="by-title" tabIndex={-1} data-screen-title>
      {children}
    </h3>
  );
}

/** The first thing asked for, and two more. Fewer things, seen from further away. */
const SHOWN = 3;

export function Campaign({ c, spot }: { c: Ctx; spot: Spot }) {
  const { config, venue, time, visits } = c.m;
  return <Ad campaign={campaignFor(config.campaigns, { venue, time, visits, spot })} t={c.t} spot={spot} />;
}

/** Never for whoever asked for the essential, nor where only what is touched has room. */
export const hasBanner = ({ prefs, config }: Machine) =>
  !prefs.simple && !prefs.low && config.blocks.some(({ id, on }) => id === "banner" && on);

export function Home({ c }: { c: Ctx }) {
  const { venue, config, prefs } = c.m;
  const { more } = VENUE[venue];
  const block = {
    categories: () => <Categories c={c} />,
    // The campaign is not in the menu: it keeps the place of the basket until there is one
    banner: null,
    popular: () => (
      <section className="by-popular">
        <h4 className="by-heading">{c.t.popular}</h4>
        <ul className="by-row by-row--main">
          {popularIn(c.m).slice(0, SHOWN).map((id, index) => (
            <Tile key={id} c={c} id={id} lead={index === 0} />
          ))}
        </ul>
      </section>
    ),
    more: () => (
      <section>
        <h4 className="by-heading">{c.t.more[venue]}</h4>
        <ul className="by-row by-row--side">
          {more.filter((id) => config.products[id].on).map((id) => (
            <Tile key={id} c={c} id={id} wide />
          ))}
        </ul>
      </section>
    ),
  };
  return (
    <>
      <Title>{c.t.greeting}</Title>
      {prefs.simple ? (
        <Categories c={c} pictures />
      ) : (
        config.blocks.map(({ id, on }) => {
          const show = on ? block[id] : null;
          return show ? (
            <div key={id} data-block={id}>
              {show()}
            </div>
          ) : null;
        })
      )}
    </>
  );
}

function Back({ c, to }: { c: Ctx; to: CategoryId | null }) {
  return (
    <button
      type="button"
      className="by-round by-back"
      aria-label={c.t.back}
      data-back
      onClick={() =>
        c.dispatch({ type: "go", screen: to ? { name: "category", id: to } : { name: "home" } })
      }
    >
      <KioskIcon name="back" />
    </button>
  );
}

export function Category({ c, id }: { c: Ctx; id: CategoryId }) {
  const [filters, setFilters] = useState<Filter[]>([]);
  const found = productsIn(c.m, id, filters);
  // Two by two, an odd one out would leave a hole, so the first takes the whole row
  const alone = c.m.format === "portrait" && found.length % 2 === 1;
  return (
    <>
      <div className="by-head">
        <Back c={c} to={null} />
        <Title>{c.t.categories[id]}</Title>
      </div>
      <div className="by-tabs" role="group" aria-label={c.t.filterLabel}>
        {VENUE[c.m.venue].filters.map((filter) => (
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
            {filters.includes(filter) ? <KioskIcon name="check" /> : null}
            {c.t.filters[filter]}
          </button>
        ))}
      </div>
      {found.length > 0 ? (
        <ul className="by-row by-row--main by-grid">
          {found.map((product, index) => (
            <Tile key={product} c={c} id={product} lead={index === 0 && alone} />
          ))}
        </ul>
      ) : (
        <p className="by-note" role="status" data-read>
          {c.t.noResults}
        </p>
      )}
    </>
  );
}

export function ProductPage({ c, id }: { c: Ctx; id: ProductId }) {
  const [extras, setExtras] = useState<Extras>({ sugar: 2, cream: false });
  const { slot } = PRODUCTS[id];
  const category = shelfOf(c.m.config, id);
  const coffee = category === "coffee";
  const text = textOf(c.m.config, c.t, id);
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
          <Lit config={c.m.config} id={id} left={c.m.venue === "vending" ? behindGlass(c, id) : 1} />
          {c.m.venue === "vending" ? <Ledge id={id} /> : null}
          {c.m.config.products[id].offer ? <span className="by-badge">{offerText(c, id)}</span> : null}
        </div>
        <div className="by-product__text" data-read>
          <Title>{text.name}</Title>
          <p>{text.detail}</p>
          {slot && c.m.venue === "vending" ? <p>{fill(c.t.slot, { slot })}</p> : null}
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
              aria-label={c.t.lessSugar}
              disabled={extras.sugar === 0}
              onClick={() => sweeten(-1)}
            >
              <KioskIcon name="minus" />
            </button>
            <button
              type="button"
              className="by-round"
              aria-label={c.t.moreSugar}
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
            <img src="/images/kiosk/cream.webp" alt="" />
            <span>{c.t.cream}</span>
            <span>+ {c.money(CREAM_PRICE)}</span>
            <Switch on={extras.cream} />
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
          <span>{c.t.buyNow}</span>
          <Knob icon="next" />
        </button>
      </div>
    </>
  );
}

function extrasText(c: Ctx, { extras }: Line) {
  if (!extras) return null;
  return `${c.t.sugar} ${extras.sugar}/${MAX_SUGAR}${extras.cream ? ` · ${c.t.cream}` : ""}`;
}

export function Basket({ c }: { c: Ctx }) {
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
          <span>{t.browse}</span>
          <Knob icon="next" />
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
            const { name } = textOf(m.config, t, line.id);
            return (
              <li key={line.key}>
                <Lit config={c.m.config} id={line.id} />
                <div className="by-lines__text" data-read>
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
        {m.venue === "restaurant" && !m.meal.away ? (
          <button
            type="button"
            className="by-option by-option--toggle"
            aria-pressed={m.meal.table}
            onClick={() => dispatch({ type: "meal", meal: { table: !m.meal.table } })}
          >
            <KioskIcon name="person" />
            <span>
              {t.table.ask}
              <small>{t.table.detail}</small>
            </span>
            <Switch on={m.meal.table} />
          </button>
        ) : null}
        {m.prefs.simple || (m.format === "landscape" && m.venue === "restaurant") ? null : (
          <>
            <h4 className="by-heading">{t.goesWith}</h4>
            <ul className="by-row by-row--side">
              {suggestions(m, 2).map((id) => (
                <Tile key={id} c={c} id={id} wide />
              ))}
            </ul>
          </>
        )}
      </div>

      <div className="by-pay">
        <dl className="by-bill" data-read>
          {discount > 0 ? (
            <div data-good>
              <dt>{t.combo[m.venue]}</dt>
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
            <span>{t.payWithCredit}</span>
            <Knob icon="next" />
          </button>
        ) : (
          <>
            {/* The reader is already listening: the card needs no button, but whoever wants one has it */}
            <button type="button" className="by-tap" onClick={() => dispatch({ type: "pay", method: "card" })}>
              <Knob icon="contactless" />
              <span>
                {t.tap.title}
                <small>{t.tap.detail}</small>
              </span>
            </button>
            <h4 className="by-pay__title">{t.payWith}</h4>
            <ul className="by-methods">
              {VENUE[m.venue].methods.filter((method) => method !== "card").map((method) => (
                <li key={method}>
                  <button type="button" onClick={() => dispatch({ type: "pay", method })}>
                    <KioskIcon name={method} />
{c.t.methods[method]}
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

/** Landscape only: there is room to keep the basket in sight while choosing. */
export function BasketRail({ c }: { c: Ctx }) {
  const { m, t, money, dispatch } = c;
  const count = unitsOf(m.lines);
  return (
    <aside className="by-rail" aria-label={t.basket}>
      <h4 className="by-heading">{t.basket}</h4>
      {count === 0 ? (
        <>
          <p className="by-note" data-read>
            {t.emptyBody}
          </p>
          {hasBanner(m) ? <Campaign c={c} spot="banner" /> : null}
        </>
      ) : (
        <ul className="by-rail__lines">
          {m.lines.map((line) => (
            <li key={line.key}>
              <Photo config={c.m.config} id={line.id} />
              <span>
                {line.qty} × {textOf(m.config, t, line.id).name}
              </span>
              <strong>{money(linePrice(m.config, line) * line.qty)}</strong>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        className="by-button"
        disabled={count === 0}
        onClick={() => dispatch({ type: "go", screen: { name: "basket" } })}
      >
        <span>{t.checkout}</span>
        <strong>{money(totalOf(m.config, m.lines))}</strong>
        <Knob icon="next" />
      </button>
    </aside>
  );
}

const UNIT_ICONS: Record<Machine["units"][number]["status"], KioskIconName | null> = {
  waiting: null,
  out: "check",
  stuck: "alert",
};

export function Delivery({ c }: { c: Ctx }) {
  const { m, t, money, dispatch } = c;
  const done = m.screen.name === "done";
  const food = m.venue === "restaurant";
  const refund = m.units.reduce((sum, u) => sum + (u.status === "stuck" ? u.refund : 0), 0);
  const { simple, low, large } = m.prefs;
  const cabinet = !food && !simple && !low && !large;
  const seated = !m.meal.away && m.meal.table;
  const title = food ? fill(t.order, { n: m.order }) : done ? t.done : t.delivering;
  const lead = !food
    ? done
      ? t.doneBody
      : t.deliveringBody
    : done
      ? fill(seated ? t.food.table : t.food.counter, { n: m.order })
      : t.food.preparing;
  return (
    <div className="by-delivery">
      <div className="by-ticket" data-done={done || undefined} data-cabinet={cabinet || undefined}>
        <span className="by-ticket__sign" aria-hidden="true">
          {food ? m.order : <KioskIcon name="below" />}
        </span>
        <div>
          <Title>{title}</Title>
          <p className="by-lead" data-lead data-read>
            {lead}
          </p>
        </div>
        {cabinet ? <Cabinet m={m} /> : null}
      </div>
      {m.unpaid ? (
        <p className="by-alert" data-read>
          <KioskIcon name="counter" />
          {t.food.unpaid}
        </p>
      ) : null}
      <ul className="by-units">
        {m.units.map((unit, index) => {
          const icon = UNIT_ICONS[unit.status];
          return (
            <li key={index} data-status={unit.status} data-read>
              <Lit config={c.m.config} id={unit.id} />
              <div>
                <p>{textOf(m.config, t, unit.id).name}</p>
                <p>{food && unit.status === "waiting" ? t.food.waiting : t.status[unit.status]}</p>
              </div>
              <span className="by-units__mark">{icon ? <KioskIcon name={icon} /> : null}</span>
            </li>
          );
        })}
      </ul>
      {refund > 0 ? (
        <p className="by-alert" role="alert" data-read>
          <KioskIcon name="alert" />
          {fill(t.refunded, { amount: money(refund) })}
        </p>
      ) : null}
      {done && m.credit > 0 ? (
        <p className="by-lead" data-read>
          {fill(t.creditLeft, { amount: money(m.credit) })}
        </p>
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
            <span>{t.finish}</span>
            <Knob icon="check" />
          </button>
        </div>
      ) : null}
    </div>
  );
}

/** The campaign is above, and everything to touch is below it, within reach. */
export function Attract({ c }: { c: Ctx }) {
  const { m, t, dispatch } = c;
  const start = (away = false) => {
    dispatch({ type: "meal", meal: { away } });
    dispatch({ type: "go", screen: { name: "home" } });
  };
  return (
    <div className="by-attract">
      {/* A shortcut for a finger anywhere. The button below does the same for everyone else. */}
      <div onClick={() => start()}>
        {m.prefs.simple ? <Ad campaign={null} t={t} spot="start" /> : <Campaign c={c} spot="start" />}
      </div>
      <div className="by-attract__menu">
        <h3 className="by-title" tabIndex={-1} data-screen-title>
          {t.greeting}
        </h3>
        {m.venue === "restaurant" ? (
          <div className="by-attract__choice">
            <button type="button" className="by-button" onClick={() => start(false)}>
              <span>{t.eatIn}</span>
              <Knob icon="meals" />
            </button>
            <button type="button" className="by-button" onClick={() => start(true)}>
              <span>{t.takeAway}</span>
              <Knob icon="basket" />
            </button>
          </div>
        ) : (
          <button type="button" className="by-button" onClick={() => start()}>
            <span>{t.start}</span>
            <Knob icon="next" />
          </button>
        )}
        <Categories c={c} />
      </div>
    </div>
  );
}
