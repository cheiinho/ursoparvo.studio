"use client";

import { useId, useRef, useState, type DragEvent } from "react";
import { fill } from "@/components/case/fill";
import {
  centsOf,
  DISCOUNTS,
  MAX_DETAIL,
  MAX_NAME,
  MIN_SIDE,
  missing,
  PICTURE_CHECKS,
} from "@/content/kiosk/catalogue";
import { euros, KIOSK_TEXT, textOf } from "@/content/kiosk/kiosk";
import {
  INITIAL_CONFIG,
  priceOf,
  PRODUCT_IDS,
  PRODUCTS,
  VENUE,
  type Machine,
  type ProductId,
  type Shelf,
  type Sold,
} from "@/content/kiosk/machine";
import { Choice, PublishBar, Toggle } from "./Controls";
import KioskIcon from "./KioskIcon";
import Photo from "./Photo";
import { readPicture, type Reading } from "./picture";
import { Tile, type Ctx } from "./screens";
import { useStore } from "./store";

const SAMPLES = ["clear", "table", "tall"] as const;
type Sample = (typeof SAMPLES)[number];
const sampleUrl = (id: Sample) => `/images/kiosk/sample-${id}.webp`;
const DRAGGED = "application/x-kiosk-sample";

const priceText = (cents: number, lang: string) => {
  const text = (cents / 100).toFixed(2);
  return lang === "en" ? text : text.replace(".", ",");
};

/** Drop a picture anywhere on it, or press it to choose a file. */
function Drop({ id, sold, onPicture }: { id: ProductId; sold: Sold; onPicture: (p: Sold["picture"]) => void }) {
  const { t: page, draft } = useStore();
  const t = page.products;
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [reading, setReading] = useState<Reading | "unreadable" | null>(null);
  const last = useRef(0);
  const empty = id === "fresh" && !sold.picture;

  const take = async (source: Blob | Promise<Blob>) => {
    const turn = ++last.current;
    const read = await Promise.resolve(source)
      .then(readPicture)
      .catch(() => null);
    // Only the last picture dropped counts
    if (turn !== last.current) return;
    setReading(read ?? "unreadable");
    if (read?.picture) onPicture(read.picture);
  };
  const sample = (name: Sample) => take(fetch(sampleUrl(name)).then((answer) => answer.blob()));
  const drop = (event: DragEvent) => {
    event.preventDefault();
    setOver(false);
    const name = event.dataTransfer.getData(DRAGGED) as Sample;
    const [file] = event.dataTransfer.files;
    if (SAMPLES.includes(name)) void sample(name);
    else if (file) void take(file);
  };
  const refused = reading === "unreadable" || (reading !== null && !reading.picture);

  return (
    <div className="by-drop">
      <div
        className="by-drop__zone"
        data-over={over || undefined}
        data-refused={refused || undefined}
        onDragOver={(event) => {
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={drop}
      >
        {empty ? (
          <KioskIcon name="picture" />
        ) : (
          <span className="by-drop__picture">
            <Photo config={draft} id={id} className="" />
          </span>
        )}
        <span>
          <strong>{t.drop}</strong>
          <small>{fill(t.rules, { n: MIN_SIDE })}</small>
        </span>
        <button type="button" className="by-key" onClick={() => input.current?.click()}>
          <KioskIcon name="upload" />
          {t.browse}
        </button>
        <input
          ref={input}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (file) void take(file);
          }}
        />
      </div>
      <div role="status">
        {reading === "unreadable" ? (
          <p className="by-drop__verdict" data-state="fail">
            <KioskIcon name="alert" />
            {t.unreadable}
          </p>
        ) : reading ? (
          <ul>
            {PICTURE_CHECKS.map((check) => {
              const ok = reading.checks[check];
              const state = ok ? "ok" : check === "clear" ? "tip" : "fail";
              return (
                <li key={check} className="by-drop__verdict" data-state={state}>
                  <KioskIcon name={ok ? "check" : "alert"} />
                  {fill(ok ? t.checks[check].ok : t.checks[check].fail, { n: MIN_SIDE })}
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
      <div className="by-samples" role="group" aria-label={t.samplesTitle}>
        <p className="case-label">{t.samplesTitle}</p>
        <ul>
          {SAMPLES.map((name) => (
            <li key={name}>
              <button
                type="button"
                draggable
                onDragStart={(event) => event.dataTransfer.setData(DRAGGED, name)}
                onClick={() => void sample(name)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={sampleUrl(name)} alt="" draggable={false} loading="lazy" />
                {t.samples[name]}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The very tile of the machine, before anything is published. */
function Proof({ id }: { id: ProductId }) {
  const { machine, lang, draft, t: page } = useStore();
  const [guides, setGuides] = useState(true);
  const m: Machine = { ...machine, config: draft, lines: [] };
  const c: Ctx = {
    m,
    dispatch: () => {},
    t: KIOSK_TEXT[lang],
    lang,
    money: (cents) => euros(cents, lang),
  };
  return (
    <div className="by-panel by-proof">
      <h3 className="type-h4">{page.products.preview}</h3>
      <div className="by-screen by-proof__screen" data-theme={draft.theme} data-guides={guides || undefined} aria-hidden="true" inert>
        <div className="by-stage">
          <div className="by-frame" data-venue={m.venue}>
            <ul className={m.venue === "vending" ? "by-row by-row--main" : "by-row"}>
              <Tile c={c} id={id} />
            </ul>
          </div>
        </div>
      </div>
      <Toggle label={page.products.guides} on={guides} onChange={setGuides} />
      <p className="type-nota text-secondary">{page.products.guidesNote}</p>
    </div>
  );
}

function Fields({ id }: { id: ProductId }) {
  const { machine: m, t: page, lang, draft, edit } = useStore();
  const t = page.products;
  const kiosk = KIOSK_TEXT[lang];
  const sold = draft.products[id];
  const [price, setPrice] = useState(() => priceText(sold.price, lang));
  const hint = useId();
  const needs = missing(id, sold);
  const priceOk = centsOf(price) !== null;
  // A picture takes a moment to read: what was typed meanwhile has to stay
  const set = (part: Partial<Sold>) =>
    edit(({ products }) => ({ products: { ...products, [id]: { ...products[id], ...part } } }));
  const shelves = VENUE[m.venue].categories.filter((shelf): shelf is Shelf => shelf !== "offers");

  return (
    <>
      <Drop id={id} sold={sold} onPicture={(picture) => set({ picture })} />
      <div className="by-form">
        <label className="by-input by-input--wide">
          <span>
            {t.name}
            <small>{sold.name.length}/{MAX_NAME}</small>
          </span>
          <input
            type="text"
            maxLength={MAX_NAME}
            value={sold.name}
            placeholder={id === "fresh" ? t.nameExample : kiosk.products[id].name}
            onChange={(event) => set({ name: event.target.value })}
          />
        </label>
        <label className="by-input by-input--wide">
          <span>
            {t.detail}
            <small>{sold.detail.length}/{MAX_DETAIL}</small>
          </span>
          <input
            type="text"
            maxLength={MAX_DETAIL}
            value={sold.detail}
            placeholder={id === "fresh" ? t.detailExample : kiosk.products[id].detail}
            onChange={(event) => set({ detail: event.target.value })}
          />
        </label>
        <label className="by-input">
          <span>{t.price}</span>
          <span className="by-input__money">
            <input
              type="text"
              inputMode="decimal"
              value={price}
              aria-invalid={!priceOk}
              aria-describedby={hint}
              onChange={(event) => {
                setPrice(event.target.value);
                const cents = centsOf(event.target.value);
                if (cents !== null) set({ price: cents });
              }}
              // What stays written is always what is charged
              onBlur={() => setPrice(priceText(sold.price, lang))}
            />
            €
          </span>
          <small id={hint}>{priceOk ? "" : t.priceError}</small>
        </label>
        {id === "fresh" ? (
          <label className="by-input">
            <span>{t.shelf}</span>
            <select value={sold.shelf} onChange={(event) => set({ shelf: event.target.value as Shelf })}>
              {shelves.map((shelf) => (
                <option key={shelf} value={shelf}>
                  {kiosk.categories[shelf]}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>
      <div className="by-fields">
        <Toggle label={t.offer} on={sold.offer} onChange={(offer) => set({ offer })} />
        {sold.offer ? (
          <div className="by-discount">
            <Choice
              legend={t.discount}
              options={DISCOUNTS.map(String)}
              names={Object.fromEntries(DISCOUNTS.map((n) => [n, `−${n}%`]))}
              value={String(sold.off)}
              onChange={(off) => set({ off: Number(off) })}
            />
            <p role="status">
              {fill(t.result, { from: euros(sold.price, lang), to: euros(priceOf(draft, id), lang) })}
            </p>
          </div>
        ) : null}
        <Toggle label={t.onSale} on={sold.on} onChange={(on) => set({ on })} />
      </div>
      {needs.length > 0 ? (
        <p className="by-drop__verdict" data-state="tip" role="status">
          <KioskIcon name="alert" />
          {t.needs[needs.length === 2 ? "both" : needs[0]]}
        </p>
      ) : null}
    </>
  );
}

/** Where the operator looks after what each machine sells. A picture, a name and a price are enough. */
export default function ProductEditor() {
  const { machine: m, t: page, lang, draft, edit } = useStore();
  const t = page.products;
  const kiosk = KIOSK_TEXT[lang];
  const [chosen, setChosen] = useState<ProductId>("cola");
  const list = PRODUCT_IDS.filter((id) => id !== "fresh" && PRODUCTS[id].venues.includes(m.venue));
  const started = draft.products.fresh.on || draft.products.fresh.picture !== null;
  // Changing the equipment changes the list
  const selected = chosen === "fresh" ? (started ? "fresh" : list[0]) : list.includes(chosen) ? chosen : list[0];
  const setFresh = (sold: Sold) => edit({ products: { ...draft.products, fresh: sold } });

  return (
    <div className="by-ads by-products case-wide">
      <div className="by-panel by-ads__list">
        <h3 className="type-h4">{t.list[m.venue]}</h3>
        <button
          type="button"
          className="by-key by-products__new"
          disabled={started}
          onClick={() => {
            const shelf: Shelf = "drinks";
            setFresh({ ...INITIAL_CONFIG.products.fresh, on: true, shelf });
            setChosen("fresh");
          }}
        >
          <KioskIcon name="plus" />
          {t.add}
        </button>
        <ul>
          {[...(started ? (["fresh"] as const) : []), ...list].map((id) => {
            const { on, offer, off } = draft.products[id];
            return (
              <li key={id}>
                <button type="button" aria-pressed={id === selected} onClick={() => setChosen(id)}>
                  <Photo config={draft} id={id} className="" />
                  <span>
                    {textOf(draft, kiosk, id).name}
                    <small>
                      {on
                        ? `${euros(priceOf(draft, id), lang)}${offer ? ` · −${off}%` : ""} · ${fill(t.stock, { n: m.stock[id] })}`
                        : t.offSale}
                    </small>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="by-panel by-ads__edit">
        <div className="by-products__title">
          <h3 className="type-h4">{textOf(draft, kiosk, selected).name}</h3>
          {selected === "fresh" ? (
            <button
              type="button"
              className="by-small by-products__bin"
              aria-label={t.discard}
              title={t.discard}
              onClick={() => {
                setFresh(INITIAL_CONFIG.products.fresh);
                setChosen(list[0]);
              }}
            >
              <KioskIcon name="bin" />
            </button>
          ) : null}
        </div>
        <Fields key={`${selected}-${m.venue}`} id={selected} />
        <PublishBar />
      </div>

      <Proof id={selected} />
    </div>
  );
}
