"use client";

import { useState } from "react";
import { fill } from "@/components/case/fill";
import { euros, KIOSK_TEXT } from "@/content/buyon/kiosk";
import {
  PRODUCT_IDS,
  PRODUCTS,
  type Config,
  type ProductId,
} from "@/content/buyon/machine";
import { Choice, PublishBar, Toggle } from "./Controls";
import KioskIcon from "./KioskIcon";
import { useStore } from "./store";

const TABS = ["layout", "products", "machine"] as const;
const PRICE_STEP = 10;
const MIN_PRICE = 10;
const MAX_PRICE = 1500;

/** Works on a draft. The machine only changes when it is published. */
export default function Remote() {
  const { machine: m, dispatch, t, lang, draft, edit } = useStore();
  const [tab, setTab] = useState<(typeof TABS)[number]>("layout");
  const setProduct = (id: ProductId, part: Partial<Config["products"][ProductId]>) =>
    edit({ products: { ...draft.products, [id]: { ...draft.products[id], ...part } } });
  const move = (index: number, by: 1 | -1) => {
    const blocks = [...draft.blocks];
    [blocks[index], blocks[index + by]] = [blocks[index + by], blocks[index]];
    edit({ blocks });
  };

  return (
    <section className="by-panel by-remote" aria-labelledby="by-remote-title">
      <header>
        <h3 id="by-remote-title" className="type-h4">
          {t.remote}
        </h3>
        <p className="type-nota text-secondary">{t.remoteNote}</p>
      </header>
      <div className="by-choice by-remote__tabs" role="group" aria-label={t.remote}>
        {TABS.map((id) => (
          <button key={id} type="button" aria-pressed={id === tab} onClick={() => setTab(id)}>
            {t.tabs[id]}
          </button>
        ))}
      </div>

      {tab === "layout" ? (
        <div className="by-fields">
          <ol className="by-blocks">
            {draft.blocks.map(({ id, on }, index) => (
              <li key={id}>
                <label>
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={(event) =>
                      edit({
                        blocks: draft.blocks.map((b) =>
                          b.id === id ? { ...b, on: event.target.checked } : b,
                        ),
                      })
                    }
                  />
                  {t.blocks[id]}
                </label>
                <button
                  type="button"
                  className="by-small"
                  aria-label={fill(t.up, { block: t.blocks[id] })}
                  disabled={index === 0}
                  onClick={() => move(index, -1)}
                >
                  <KioskIcon name="up" />
                </button>
                <button
                  type="button"
                  className="by-small"
                  aria-label={fill(t.down, { block: t.blocks[id] })}
                  disabled={index === draft.blocks.length - 1}
                  onClick={() => move(index, 1)}
                >
                  <KioskIcon name="down" />
                </button>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {tab === "products" ? (
        <div className="by-fields">
          <div className="by-table" tabIndex={0} role="region" aria-label={t.tabs.products}>
            <table>
              <thead>
                <tr>
                  <th scope="col">{t.columns.product}</th>
                  <th scope="col">{t.columns.price}</th>
                  <th scope="col">{t.columns.offer}</th>
                  <th scope="col">{t.columns.onSale}</th>
                  <th scope="col">{t.columns.stock}</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCT_IDS.filter((id) => PRODUCTS[id].venues.includes(m.venue)).map((id) => {
                  const { name } = KIOSK_TEXT[lang].products[id];
                  const { price, offer, on } = draft.products[id];
                  return (
                    <tr key={id}>
                      <th scope="row">{name}</th>
                      <td>
                        <span className="by-stepper">
                          <button
                            type="button"
                            className="by-small"
                            aria-label={fill(t.cheaper, { product: name })}
                            disabled={price <= MIN_PRICE}
                            onClick={() => setProduct(id, { price: price - PRICE_STEP })}
                          >
                            <KioskIcon name="minus" />
                          </button>
                          <span>{euros(price, lang)}</span>
                          <button
                            type="button"
                            className="by-small"
                            aria-label={fill(t.dearer, { product: name })}
                            disabled={price >= MAX_PRICE}
                            onClick={() => setProduct(id, { price: price + PRICE_STEP })}
                          >
                            <KioskIcon name="plus" />
                          </button>
                        </span>
                      </td>
                      <td>
                        <input
                          type="checkbox"
                          aria-label={`${t.columns.offer}: ${name}`}
                          checked={offer}
                          onChange={(event) => setProduct(id, { offer: event.target.checked })}
                        />
                      </td>
                      <td>
                        <input
                          type="checkbox"
                          aria-label={`${t.columns.onSale}: ${name}`}
                          checked={on}
                          onChange={(event) => setProduct(id, { on: event.target.checked })}
                        />
                      </td>
                      <td>{m.stock[id]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Toggle label={t.combo} on={draft.combo} onChange={(combo) => edit({ combo })} />
        </div>
      ) : null}

      {tab === "machine" ? (
        <div className="by-fields">
          <Toggle label={t.service} on={draft.service} onChange={(service) => edit({ service })} />
          <Choice
            legend={t.theme}
            options={["light", "dark"] as const}
            names={t.themes}
            value={draft.theme}
            onChange={(theme) => edit({ theme })}
          />
          <button type="button" className="by-key" onClick={() => dispatch({ type: "restock" })}>
            {t.restock}
          </button>
        </div>
      ) : null}

      <PublishBar />
    </section>
  );
}
