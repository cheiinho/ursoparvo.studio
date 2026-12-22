"use client";

import { useId, useState, type CSSProperties } from "react";
import { fill } from "@/components/case/fill";
import {
  AREAS,
  GALLERY_KINDS,
  kindsPerPage,
  LINKED_MARKETS,
  MAX_MARKETS,
  SCALE,
  type Area,
} from "@/content/gallery/scale";
import type { GalleryContent } from "@/content/gallery/types";
import Choice from "./Choice";

type Props = { content: GalleryContent["scale"]; decimal: string };

const percent = (part: number, whole: number) => Math.round((part / whole) * 100);

/** What was counted on one site, area by area. */
export function ScaleDashboard({ content: c, decimal }: Props) {
  const [area, setArea] = useState<Area>("all");
  const data = SCALE[area];
  const figures = [
    { value: `${data.use.filter(Boolean).length}`, label: c.figures.kinds },
    { value: kindsPerPage(data).toFixed(1).replace(".", decimal), label: c.figures.average },
    { value: `${percent(data.mixed, data.withGallery)}%`, label: c.figures.mixed },
  ];

  return (
    <div className="gg-scale">
      <Choice
        legend={c.areaLabel}
        options={AREAS.map((value) => ({ value, label: c.areas[value] }))}
        value={area}
        onChange={setArea}
      />
      <ul className="gg-scale__figures" aria-live="polite">
        {figures.map(({ value, label }) => (
          <li key={label}>
            <span className="case-figure">{value}</span>
            {label}
          </li>
        ))}
      </ul>
      <figure className="gg-scale__chart">
        <figcaption>
          <h3 className="type-h4">{c.chartTitle}</h3>
          <p className="type-nota text-secondary">
            {fill(c.chartNote, { n: data.withGallery, total: data.pages })}
          </p>
        </figcaption>
        <ul>
          {GALLERY_KINDS.map((kind, index) => {
            const share = percent(data.use[index], data.withGallery);
            return (
              <li key={kind}>
                <span className="gg-scale__name">{c.kinds[kind]}</span>
                <span className="gg-scale__value">{share}%</span>
                <span className="gg-scale__track" aria-hidden="true">
                  <span style={{ "--share": `${share}%` } as CSSProperties} />
                </span>
                <span className="gg-scale__detail type-nota text-secondary">
                  {fill(c.bar, { pages: data.use[index], blocks: data.blocks[index] })}
                </span>
              </li>
            );
          })}
        </ul>
      </figure>
    </div>
  );
}

/** What the same habit costs when every market keeps its own galleries. */
export function ScaleSimulator({ content: c }: Omit<Props, "decimal">) {
  const [markets, setMarkets] = useState(LINKED_MARKETS);
  const [kinds, setKinds] = useState(2);
  const field = useId();
  const total = markets * kinds;
  const ranges = [
    { id: "markets", label: c.simulator.markets, value: markets, max: MAX_MARKETS, set: setMarkets },
    { id: "kinds", label: c.simulator.kinds, value: kinds, max: GALLERY_KINDS.length, set: setKinds },
  ];

  return (
    <div className="gg-simulator">
      <div className="gg-simulator__ranges">
        {ranges.map(({ id, label, value, max, set }) => (
          <div key={id}>
            <label htmlFor={`${field}-${id}`}>{label}</label>
            <output htmlFor={`${field}-${id}`} className="type-h4">
              {value}
            </output>
            <input
              id={`${field}-${id}`}
              type="range"
              min={1}
              max={max}
              value={value}
              onChange={(event) => set(Number(event.target.value))}
            />
          </div>
        ))}
      </div>
      <div className="gg-simulator__sides">
        <div>
          <p>
            <span className="case-figure">{total}</span> {c.simulator.before}
          </p>
          <div className="gg-simulator__cells" aria-hidden="true">
            {Array.from({ length: total }, (_, index) => (
              <span key={index} />
            ))}
          </div>
        </div>
        <div>
          <p>
            <span className="case-figure">1</span> {c.simulator.after}
          </p>
          <div className="gg-simulator__cells" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
      <p className="type-nota text-secondary">{c.simulator.note}</p>
    </div>
  );
}
