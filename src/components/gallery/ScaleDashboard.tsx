"use client";

import { useState, type CSSProperties } from "react";
import { fill } from "@/components/case/fill";
import {
  COMPONENTS,
  inUse,
  perPage,
  REGION_LIST,
  SITE_LIST,
  SITES,
  type Region,
  type Site,
} from "@/content/gallery/scale";
import type { GalleryContent } from "@/content/gallery/types";
import Choice from "./Choice";

type Content = GalleryContent["problem"];

const percent = (part: number, whole: number) => Math.round((part / whole) * 100);

/** Every country with a site of its own, region by region. */
export function Reach({
  content: c,
  countries,
}: {
  content: Content["reach"];
  /** Names in the language of the page. */
  countries: Record<Region, readonly string[]>;
}) {
  const [region, setRegion] = useState<Region | "all">("all");
  const shown = region === "all" ? REGION_LIST : [region];
  return (
    <div className="gg-panelled">
      <h3 className="type-h3">{c.title}</h3>
      <Choice
        legend={c.label}
        options={(["all", ...REGION_LIST] as const).map((value) => ({
          value,
          label: `${c.regions[value]} ${
            value === "all"
              ? REGION_LIST.reduce((sum, key) => sum + countries[key].length, 0)
              : countries[value].length
          }`,
        }))}
        value={region}
        onChange={setRegion}
      />
      <ul className="gg-countries" aria-live="polite">
        {shown.flatMap((key) => countries[key].map((name) => <li key={name}>{name}</li>))}
      </ul>
    </div>
  );
}

/** The gallery components counted on each site that could be read. */
export function ComponentsBySite({
  content: c,
  decimal,
}: {
  content: Content["components"];
  decimal: string;
}) {
  const [site, setSite] = useState<Site>("international");
  const data = SITES[site];
  const bars = COMPONENTS[data.system]
    .map((component, index) => ({ component, pages: data.use[index] }))
    .filter(({ pages }) => pages > 0)
    .sort((a, b) => b.pages - a.pages);
  const figures = [
    { value: String(inUse(data)), label: c.figures.components },
    { value: perPage(data).toFixed(1).replace(".", decimal), label: c.figures.average },
    { value: `${percent(data.mixed, data.withGallery)}%`, label: c.figures.mixed },
  ];

  return (
    <div className="gg-panelled">
      <h3 className="type-h3">{c.title}</h3>
      <Choice
        legend={c.label}
        options={SITE_LIST.map((value) => ({ value, label: c.sites[value] }))}
        value={site}
        onChange={setSite}
      />
      <ul className="gg-scale__figures" aria-live="polite">
        {figures.map(({ value, label }) => (
          <li key={label}>
            <span className="case-figure">{value}</span>
            {label}
          </li>
        ))}
      </ul>
      <ul className="gg-scale__bars" aria-label={c.title}>
        {bars.map(({ component, pages }) => {
          const share = percent(pages, data.withGallery);
          return (
            <li key={component}>
              <span className="gg-scale__name">{c.names[component]}</span>
              <span className="gg-scale__track" aria-hidden="true">
                <span style={{ "--share": `${share}%` } as CSSProperties} />
              </span>
              <span className="gg-scale__value">{share}%</span>
            </li>
          );
        })}
      </ul>
      <p className="type-nota text-secondary">
        {fill(c.note, { n: data.withGallery, total: data.pages })}
      </p>
    </div>
  );
}
