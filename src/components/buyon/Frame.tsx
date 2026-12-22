import type { ReactNode } from "react";
import { totalOf, unitsOf } from "@/content/buyon/machine";
import KioskIcon, { type KioskIconName } from "./KioskIcon";
import {
  Attract,
  Basket,
  BasketRail,
  Campaign,
  Category,
  countText,
  Delivery,
  hasBanner,
  Home,
  Knob,
  ProductPage,
  Thumbs,
  type Ctx,
} from "./screens";

export type Tool = { icon: KioskIconName; name: string; on?: boolean; run: () => void };

/** One screen of the machine with everything that never moves around it. */
export default function Frame({
  c,
  tools,
  covered = false,
}: {
  c: Ctx;
  tools: readonly Tool[];
  covered?: boolean;
}): ReactNode {
  const { m, dispatch, t } = c;
  const { screen, config } = m;
  const count = unitsOf(m.lines);
  const wide = m.format === "landscape";
  const choosing = screen.name === "home" || screen.name === "category" || screen.name === "product";
  return (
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
          <div
            key={"id" in screen ? `${screen.name}-${screen.id}` : screen.name}
            className={`by-view by-view--${screen.name}`}
          >
            {screen.name === "home" ? <Home c={c} /> : null}
            {screen.name === "category" ? <Category c={c} id={screen.id} /> : null}
            {screen.name === "product" ? <ProductPage c={c} id={screen.id} /> : null}
            {screen.name === "basket" ? <Basket c={c} /> : null}
            {screen.name === "dispense" || screen.name === "done" ? <Delivery c={c} /> : null}
          </div>
          {wide && choosing ? <BasketRail c={c} /> : null}
          {!wide && count === 0 && screen.name === "home" && hasBanner(m) ? (
            <div className="by-foot">
              <Campaign c={c} spot="banner" />
            </div>
          ) : !wide && choosing ? (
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
                  <Thumbs c={c} />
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
  );
}
