"use client";

import { animate } from "framer-motion";
import { useEffect, useId, useRef, useState, type ChangeEvent, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import {
  COLUMNS,
  COMPOSITIONS,
  COUNTS,
  gridHeight,
  heightOf,
  kept,
  LIST_BELOW,
  LOW_CROP,
  SIXTHS,
  type Count,
  type Focus,
} from "@/content/gallery/layout";
import {
  MEDIA,
  MEDIA_IDS,
  placeMedia,
  STARTING_MEDIA,
  type MediaId,
} from "@/content/gallery/media";
import {
  LANGUAGE_LIST,
  LANGUAGES,
  LINES,
  TILE_PARTS,
  type DemoContent,
  type GalleryUi,
  type Language,
  type Line,
  type MediaText,
  type TilePart,
} from "@/content/gallery/types";
import Choice from "./Choice";
import { fill } from "@/components/case/fill";
import FocusPicker from "./FocusPicker";
import Gallery, { TRAVEL_S, type GalleryLayout } from "./Gallery";
import { DEVICE_WIDTH, DEVICES } from "./layout-style";
import { useReducedMotion } from "./preferences";
import Warnings, { type Warning } from "./Warnings";

const MAX_LENGTH: Record<TilePart, number> = { overline: 60, headline: 80, description: 280 };

type Translations = Record<Language, { ui: GalleryUi; library: Record<MediaId, MediaText> }>;
/** A tile is edited one side at a time, so the form stays short. */
const PANES = ["media", "text"] as const;
type Pane = (typeof PANES)[number];

type Texts = Record<Language, Record<MediaId, MediaText>>;

/** The page builder's side: number of tiles, then the content of each one. */
export default function GalleryBuilder({
  ui,
  translations,
}: {
  ui: DemoContent;
  translations: Translations;
}) {
  const [count, setCount] = useState<Count>(5);
  const [picks, setPicks] = useState(STARTING_MEDIA);
  const [language, setLanguage] = useState(ui.language);
  const [line, setLine] = useState<Line>("core");
  const [texts, setTexts] = useState(
    () =>
      Object.fromEntries(
        LANGUAGE_LIST.map((value) => [value, translations[value].library]),
      ) as Texts,
  );
  const [focus, setFocus] = useState<Partial<Record<MediaId, Focus>>>({});
  /** Texts longer than their lines at the current width, as "tile.part tile.part". */
  const [cut, setCut] = useState("");
  /** Parts taken off a tile. The text is kept, in case the part comes back. */
  const [off, setOff] = useState<ReadonlySet<string>>(new Set());
  const [selected, setSelected] = useState(0);
  const [pane, setPane] = useState<Pane>("media");
  /** Width asked for, in px. The page may have less to give. */
  const [asked, setAsked] = useState(DEVICE_WIDTH.desktop);
  /** While the width is dragged the tiles reflow at once, as in a browser window. */
  const [dragged, setDragged] = useState(false);
  /** Measured width of the preview; 0 until the first measure. */
  const [width, setWidth] = useState(0);
  const preview = useRef<HTMLDivElement>(null);
  const moving = useRef<{ stop: () => void }>(undefined);
  const reduced = useReducedMotion();
  const field = useId();

  useEffect(() => {
    if (!preview.current) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(preview.current);
    return () => {
      observer.disconnect();
      moving.current?.stop();
    };
  }, []);

  const layout: GalleryLayout | undefined =
    width === 0 ? undefined : width <= LIST_BELOW ? "list" : "grid";

  /** Undefined between presets, while the width is dragged or still moving. */
  const device = DEVICES.find((name) => DEVICE_WIDTH[name] === asked);

  /**
   * Moves to a preset. The width travels only while there are three columns;
   * the change to or from the list happens in one go, so that the tiles have
   * a fixed place to travel to.
   */
  const goTo = (target: number) => {
    moving.current?.stop();
    setDragged(false);
    if (reduced || !width) {
      setAsked(target);
      return;
    }
    const edge = LIST_BELOW + 1;
    const toList = target <= LIST_BELOW;
    if (toList && layout === "list") {
      setAsked(target);
      return;
    }
    const fromList = layout === "list";
    if (fromList) setAsked(edge);
    moving.current = animate(fromList ? edge : width, toList ? edge : target, {
      duration: 0.9,
      delay: fromList ? TRAVEL_S : 0,
      ease: [0.4, 0, 0.2, 1],
      onUpdate: setAsked,
      onComplete: () => setAsked(target),
    });
  };

  const readout = `${fill(ui.measure, { width: Math.round(width) })} · ${layout === "list" ? ui.list : ui.grid}`;

  const slots = COMPOSITIONS[count];
  const rows = gridHeight(slots);
  const media = picks[count];
  const id = media[selected];
  const slot = slots[selected];
  const text = texts[language][id];
  const { tag, dir } = LANGUAGES[language];

  const pick = (next: MediaId) =>
    setPicks((all) => ({ ...all, [count]: placeMedia(all[count], selected, next) }));

  const write = (key: keyof MediaText, value: string) =>
    setTexts((all) => ({
      ...all,
      [language]: { ...all[language], [id]: { ...all[language][id], [key]: value } },
    }));

  const toggle = (part: TilePart) =>
    setOff((all) => {
      const next = new Set(all);
      const key = `${id}.${part}`;
      if (!next.delete(key)) next.add(key);
      return next;
    });

  const shown = (item: MediaId) => {
    const visible = { ...texts[language][item] };
    for (const part of TILE_PARTS) if (off.has(`${item}.${part}`)) visible[part] = "";
    return visible;
  };

  // The browser breaks the lines, so it is the one to ask which texts are cut.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const tiles = preview.current?.querySelectorAll(".gg-tile") ?? [];
      const found = Array.from(tiles).flatMap((tile, index) =>
        TILE_PARTS.filter((part) => {
          const line = tile.querySelector(`.gg-tile__${part}`);
          return line && line.scrollHeight - line.clientHeight > 6;
        }).map((part) => `${index}.${part}`),
      );
      setCut(found.join(" "));
    });
    return () => cancelAnimationFrame(frame);
  }, [texts, language, line, off, picks, count, width]);

  const warnings: Warning[] = media.flatMap((item, index) => {
    const n = index + 1;
    const tile = slots[index].format;
    const share = kept(MEDIA[item].format, tile);
    const parts = TILE_PARTS.filter((part) => cut.split(" ").includes(`${index}.${part}`));
    const found: Warning[] = [];
    if (share < LOW_CROP) {
      const text = fill(ui.warnings.crop, { n, kept: Math.round(share * 100), tile });
      found.push({ tile: index, text, field: `${field}-media` });
    }
    if (parts.length) {
      const names = parts.map((part) => ui.partNames[part]).join(", ");
      const text = fill(ui.warnings.cut, { n, parts: names });
      found.push({ tile: index, text, field: `${field}-${parts[0]}` });
    }
    if (!texts[language][item].alt.trim()) {
      found.push({ tile: index, text: fill(ui.warnings.alt, { n }), field: `${field}-alt` });
    }
    return found;
  });

  const goToField = (warning: Warning) => {
    flushSync(() => {
      setSelected(warning.tile);
      setPane(warning.field === `${field}-media` ? "media" : "text");
    });
    document.getElementById(warning.field)?.focus();
  };

  return (
    <div className="gg-builder">
      <div className="gg-panel">
        <div className="gg-panel__layout">
          <Choice
            legend={ui.count}
            options={COUNTS.map((value) => ({ value, label: String(value) }))}
            value={count}
            onChange={(value) => {
              setDragged(false);
              setCount(value);
              setSelected((index) => Math.min(index, value - 1));
            }}
          />
          <div className="gg-picker" role="group" aria-label={ui.chooseTile}>
            <p className="case-label" aria-hidden="true">
              {ui.chooseTile}
            </p>
            <div
              className="gg-picker__map"
              dir={dir}
              style={{ aspectRatio: `${COLUMNS * SIXTHS} / ${rows}` }}
            >
              {slots.map(({ format, column, top, span }, index) => {
                const warned = warnings.some(({ tile }) => tile === index);
                const style: CSSProperties = {
                  insetInlineStart: `${(column / COLUMNS) * 100}%`,
                  top: `${(top / rows) * 100}%`,
                  width: `${(span / COLUMNS) * 100}%`,
                  height: `${(heightOf(format, span) / rows) * 100}%`,
                };
                return (
                  <button
                    key={media[index]}
                    type="button"
                    style={style}
                    aria-pressed={index === selected}
                    aria-label={`${ui.tile} ${index + 1}, ${format}, ${ui.library[media[index]].headline}${warned ? `, ${ui.warnings.mark}` : ""}`}
                    onClick={() => setSelected(index)}
                  >
                    <span>{index + 1}</span>
                    {warned ? <span className="gg-picker__mark">!</span> : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="gg-panel__content">
          <Choice
            legend={`${ui.tile} ${selected + 1}`}
            options={PANES.map((value) => ({ value, label: ui.panes[value] }))}
            value={pane}
            onChange={setPane}
          />
          {pane === "media" ? (
            <>
              <div className="field">
                <label htmlFor={`${field}-media`}>{ui.media}</label>
                <select
                  id={`${field}-media`}
                  value={id}
                  onChange={(event) => pick(event.target.value as MediaId)}
                  aria-describedby={`${field}-fit`}
                >
                  {MEDIA_IDS.map((option) => (
                    <option key={option} value={option}>
                      {`${ui.library[option].headline} · ${ui[MEDIA[option].kind]} ${MEDIA[option].format}`}
                    </option>
                  ))}
                </select>
                <p id={`${field}-fit`} className="type-nota text-secondary" aria-live="polite">
                  {fill(ui.fit, {
                    source: MEDIA[id].format,
                    tile: slot.format,
                    kept: Math.round(kept(MEDIA[id].format, slot.format) * 100),
                  })}
                </p>
              </div>
              <FocusPicker
                id={id}
                tile={slot.format}
                focus={focus[id] ?? MEDIA[id].focus}
                onChange={(next) => setFocus((all) => ({ ...all, [id]: next }))}
                ui={ui.focus}
              />
            </>
          ) : (
            <>
              <fieldset className="gg-parts">
                <legend className="case-label">{ui.partsLegend}</legend>
                {TILE_PARTS.map((part) => {
                  const on = !off.has(`${id}.${part}`);
                  const props = {
                    id: `${field}-${part}`,
                    "aria-label": ui.parts[part],
                    lang: tag,
                    dir,
                    value: text[part],
                    disabled: !on,
                    maxLength: MAX_LENGTH[part],
                    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                      write(part, event.target.value),
                  };
                  return (
                    <div key={part} className="field">
                      <label className="gg-parts__toggle">
                        <input type="checkbox" checked={on} onChange={() => toggle(part)} />
                        {ui.parts[part]}
                      </label>
                      {part === "description" ? <textarea rows={3} {...props} /> : <input {...props} />}
                    </div>
                  );
                })}
              </fieldset>
              <div className="field">
                <label htmlFor={`${field}-alt`}>{ui.alt}</label>
                <textarea
                  id={`${field}-alt`}
                  rows={2}
                  lang={tag}
                  dir={dir}
                  maxLength={280}
                  value={text.alt}
                  aria-describedby={`${field}-alt-hint`}
                  onChange={(event) => write("alt", event.target.value)}
                />
                <p id={`${field}-alt-hint`} className="type-nota text-secondary">
                  {ui.altHint}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="gg-language">
        <Choice
          legend={ui.chooseLine}
          options={LINES.map((value) => ({ value, label: ui.lines[value] }))}
          value={line}
          onChange={setLine}
        />
        <Choice
          legend={ui.chooseLanguage}
          options={LANGUAGE_LIST.map((value) => ({
            value,
            label: LANGUAGES[value].name,
            lang: LANGUAGES[value].tag,
          }))}
          value={language}
          onChange={setLanguage}
        />
        <Warnings
          warnings={warnings}
          title={ui.warnings.title}
          none={ui.warnings.none}
          onGo={goToField}
        />
      </div>
      <div className="gg-widths">
        <Choice
          legend={ui.device}
          options={DEVICES.map((value) => ({ value, label: ui.devices[value] }))}
          value={device}
          onChange={(value) => goTo(DEVICE_WIDTH[value])}
        />
        <div className="gg-widths__drag">
          <label htmlFor={`${field}-width`} className="case-label">
            {ui.width}
          </label>
          <div className="gg-widths__row">
            <input
              id={`${field}-width`}
              type="range"
              min={DEVICE_WIDTH.phone}
              max={DEVICE_WIDTH.desktop}
              value={Math.round(asked)}
              aria-valuetext={readout}
              onChange={(event) => {
                moving.current?.stop();
                setDragged(true);
                setAsked(Number(event.target.value));
              }}
            />
            <output htmlFor={`${field}-width`}>{width ? readout : ""}</output>
          </div>
        </div>
      </div>
      <div
        ref={preview}
        className={`gg-preview ${layout === "list" ? "gg-preview--device" : ""}`}
        style={{ "--asked": `${asked}px` } as CSSProperties}
        role="region"
        aria-label={ui.preview}
        tabIndex={layout === "list" ? 0 : undefined}
      >
        <Gallery
          slots={slots}
          items={media.map((item) => ({ id: item, text: shown(item), focus: focus[item] }))}
          ui={translations[language].ui}
          language={language}
          name={`${media.length} tiles`}
          line={line}
          layout={layout}
          animated={!dragged}
          editing={pane === "text" ? selected : undefined}
        />
      </div>
      <p className="type-meta text-secondary">{ui.credit}</p>
    </div>
  );
}
