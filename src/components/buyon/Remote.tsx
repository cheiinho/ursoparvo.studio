"use client";

import { useState, type Dispatch } from "react";
import { fill } from "@/components/case/fill";
import { euros, KIOSK_TEXT, type KioskLang } from "@/content/buyon/kiosk";
import {
  BANNERS,
  CAMPAIGNS,
  PRODUCT_IDS,
  type Action,
  type Config,
  type Machine,
  type ProductId,
} from "@/content/buyon/machine";
import type { SimulatorText } from "@/content/buyon/types";
import KioskIcon from "./KioskIcon";

const TABS = ["layout", "products", "machine"] as const;
const PRICE_STEP = 10;
const MIN_PRICE = 10;
const MAX_PRICE = 500;

function Choice<T extends string>({
  legend,
  options,
  names,
  value,
  onChange,
}: {
  legend: string;
  options: readonly T[];
  names: Record<T, string>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="by-field" role="group" aria-label={legend}>
      <span>{legend}</span>
      <span className="by-choice">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === value}
            onClick={() => onChange(option)}
          >
            {names[option]}
          </button>
        ))}
      </span>
    </div>
  );
}

function Toggle({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <label className="by-field">
      <span>{label}</span>
      <input type="checkbox" checked={on} onChange={(event) => onChange(event.target.checked)} />
    </label>
  );
}

/** Works on a draft. The machine only changes when it is published. */
export default function Remote({
  machine: m,
  dispatch,
  t,
  lang,
}: {
  machine: Machine;
  dispatch: Dispatch<Action>;
  t: SimulatorText;
  lang: KioskLang;
}) {
  const live = m.pending ?? m.config;
  const [draft, setDraft] = useState<Config>(live);
  const [tab, setTab] = useState<(typeof TABS)[number]>("layout");
  const changed = draft !== live;
  const set = (part: Partial<Config>) => setDraft((d) => ({ ...d, ...part }));
  const setProduct = (id: ProductId, part: Partial<Config["products"][ProductId]>) =>
    setDraft((d) => ({
      ...d,
      products: { ...d.products, [id]: { ...d.products[id], ...part } },
    }));
  const move = (index: number, by: 1 | -1) =>
    setDraft((d) => {
      const blocks = [...d.blocks];
      [blocks[index], blocks[index + by]] = [blocks[index + by], blocks[index]];
      return { ...d, blocks };
    });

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
                      set({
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
          <Choice
            legend={t.banner}
            options={BANNERS}
            names={t.banners}
            value={draft.banner}
            onChange={(banner) => set({ banner })}
          />
          <Choice
            legend={t.campaign}
            options={CAMPAIGNS}
            names={t.campaigns}
            value={draft.campaign}
            onChange={(campaign) => set({ campaign })}
          />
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
                {PRODUCT_IDS.map((id) => {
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
          <Toggle label={t.combo} on={draft.combo} onChange={(combo) => set({ combo })} />
        </div>
      ) : null}

      {tab === "machine" ? (
        <div className="by-fields">
          <Toggle label={t.service} on={draft.service} onChange={(service) => set({ service })} />
          <Choice
            legend={t.theme}
            options={["light", "dark"] as const}
            names={t.themes}
            value={draft.theme}
            onChange={(theme) => set({ theme })}
          />
          <button type="button" className="by-key" onClick={() => dispatch({ type: "restock" })}>
            {t.restock}
          </button>
        </div>
      ) : null}

      <footer>
        <p className="type-nota" role="status">
          {changed ? t.changes : m.pending ? t.waiting : t.published}
        </p>
        <button
          type="button"
          className="by-key by-key--strong"
          disabled={!changed}
          onClick={() => dispatch({ type: "publish", config: draft })}
        >
          {t.publish}
        </button>
      </footer>
    </section>
  );
}
