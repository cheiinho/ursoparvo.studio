"use client";

import { useId, useState, type Dispatch, type ReactNode } from "react";
import { fill } from "@/components/case/fill";
import { campaignFor, type Spot } from "@/content/buyon/campaigns";
import type { KioskLang, KioskText } from "@/content/buyon/kiosk";
import {
  available,
  comboDiscount,
  CREAM_PRICE,
  dueOf,
  linePrice,
  MAX_SUGAR,
  priceOf,
  PRODUCTS,
  productsIn,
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
  type Method,
  type ProductId,
} from "@/content/buyon/machine";
import Ad from "./Ad";
import KioskIcon, { type KioskIconName } from "./KioskIcon";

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

function Photo({ id }: { id: ProductId }) {
  // Small local files at a fixed place: the optimiser has nothing to add
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="by-photo" data-cover={PRODUCTS[id].cover || undefined} src={`/images/buyon/${PRODUCTS[id].image}.webp`} alt="" draggable={false} />;
}

function Price({ c, id, label }: { c: Ctx; id: ProductId; label?: string }) {
  const sold = c.m.config.products[id];
  return (
    <span className="by-price" id={label}>
      {c.money(priceOf(c.m.config, id))}
      {sold.offer ? <s>{c.money(sold.price)}</s> : null}
    </span>
  );
}

function Tile({ c, id, wide = false }: { c: Ctx; id: ProductId; wide?: boolean }) {
  const { name } = c.t.products[id];
  const price = useId();
  const left = c.m.stock[id];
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
          aria-describedby={price}
          onClick={() => c.dispatch({ type: "go", screen: { name: "product", id } })}
        >
          {name}
        </button>
        {left > 0 ? (
          <Price c={c} id={id} label={price} />
        ) : (
          <span className="by-price" id={price}>
            {c.t.soldOut}
          </span>
        )}
      </div>
      {badge ? <span className="by-badge">{badge}</span> : null}
      <button
        type="button"
        className="by-round by-tile__add"
        aria-label={fill(c.t.add, { product: name })}
        disabled={available(c.m, id) < 1}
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
      {VENUE[c.m.venue].categories.map((id) => (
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

export function Title({ children }: { children: ReactNode }) {
  return (
    <h3 className="by-title" tabIndex={-1} data-screen-title>
      {children}
    </h3>
  );
}

function Campaign({ c, spot }: { c: Ctx; spot: Spot }) {
  const { config, venue, time, visits } = c.m;
  return <Ad campaign={campaignFor(config.campaigns, { venue, time, visits, spot })} t={c.t} spot={spot} />;
}

export function Home({ c }: { c: Ctx }) {
  const { venue, config, prefs } = c.m;
  const { popular, more } = VENUE[venue];
  const sold = (ids: readonly ProductId[]) => ids.filter((id) => config.products[id].on);
  const block = {
    categories: () => <Categories c={c} />,
    banner: () => <Campaign c={c} spot="banner" />,
    popular: () => (
      <section>
        <h4 className="by-heading">{c.t.popular}</h4>
        <ul className="by-row by-row--4">
          {sold(popular).map((id) => (
            <Tile key={id} c={c} id={id} />
          ))}
        </ul>
      </section>
    ),
    more: () => (
      <section>
        <h4 className="by-heading">{c.t.more[venue]}</h4>
        <ul className="by-row by-row--3">
          {sold(more).map((id) => (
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
        <Categories c={c} />
      ) : (
        config.blocks.map(({ id, on }) => (on ? <div key={id}>{block[id]()}</div> : null))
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
        <ul className="by-row by-row--3 by-grid">
          {found.map((product) => (
            <Tile key={product} c={c} id={product} />
          ))}
        </ul>
      ) : (
        <p className="by-note" role="status" data-read>
          {c.t.noResults}
        </p>
      )}
      {c.m.prefs.simple ? null : (
        <section>
          <h4 className="by-heading">{c.t.goesWith}</h4>
          <ul className="by-row by-row--3">
            {suggestions(c.m, 20)
              .filter((product) => !productsIn(c.m, id).includes(product))
              .slice(0, 3)
              .map((product) => (
                <Tile key={product} c={c} id={product} wide />
              ))}
          </ul>
        </section>
      )}
    </>
  );
}

export function ProductPage({ c, id }: { c: Ctx; id: ProductId }) {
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
        <div className="by-product__text" data-read>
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
      {c.m.prefs.simple ? null : <section>
        <h4 className="by-heading">{c.t.goesWith}</h4>
        <ul className="by-row by-row--3">
          {suggestions(c.m, 9)
            .filter((other) => other !== id && PRODUCTS[other].category !== category)
            .slice(0, 3)
            .map((other) => (
              <Tile key={other} c={c} id={other} wide />
            ))}
        </ul>
      </section>}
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
            <span className="by-tick">
              <KioskIcon name={m.meal.table ? "check" : "plus"} />
            </span>
          </button>
        ) : null}
        {m.prefs.simple ? null : (
          <>
            <h4 className="by-heading">{t.goesWith}</h4>
            <ul className="by-row by-row--3">
              {suggestions(m, 3).map((id) => (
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
            {t.payWithCredit}
          </button>
        ) : (
          <>
            <h4 className="by-pay__title">{t.payWith}</h4>
            <ul className="by-methods">
              {VENUE[m.venue].methods.map((method) => (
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

/** Landscape only: there is room to keep the basket in sight while choosing. */
export function BasketRail({ c }: { c: Ctx }) {
  const { m, t, money, dispatch } = c;
  const count = unitsOf(m.lines);
  const advert = !m.prefs.simple && m.config.blocks.some(({ id, on }) => id === "banner" && on);
  return (
    <aside className="by-rail" aria-label={t.basket}>
      <h4 className="by-heading">{t.basket}</h4>
      {count === 0 ? (
        <>
          <p className="by-note" data-read>
            {t.emptyBody}
          </p>
          {advert ? <Campaign c={c} spot="banner" /> : null}
        </>
      ) : (
        <ul className="by-rail__lines">
          {m.lines.map((line) => (
            <li key={line.key}>
              <Photo id={line.id} />
              <span>
                {line.qty} × {t.products[line.id].name}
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
      <Title>{title}</Title>
      <p className="by-lead" data-lead data-read>
        {lead}
      </p>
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
              <Photo id={unit.id} />
              <div>
                <p>{t.products[unit.id].name}</p>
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
            {t.finish}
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
              <KioskIcon name="meals" />
              {t.eatIn}
            </button>
            <button type="button" className="by-button" onClick={() => start(true)}>
              <KioskIcon name="basket" />
              {t.takeAway}
            </button>
          </div>
        ) : (
          <button type="button" className="by-button" onClick={() => start()}>
            <KioskIcon name="touch" />
            {t.start}
          </button>
        )}
        <Categories c={c} />
      </div>
    </div>
  );
}
