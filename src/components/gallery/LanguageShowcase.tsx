"use client";

import { useState } from "react";
import { COMPOSITIONS } from "@/content/gallery/layout";
import { STARTING_MEDIA, type MediaId } from "@/content/gallery/media";
import {
  LANGUAGE_LIST,
  LANGUAGES,
  type GalleryContent,
  type GalleryUi,
  type Language,
  type MediaText,
} from "@/content/gallery/types";
import Choice from "./Choice";
import { fill } from "@/components/case/fill";
import Gallery from "./Gallery";
import Icon, { type IconName } from "@/components/case/Icon";

/** Four tiles fit a screen, so the whole grid is in view when it mirrors. */
const COUNT = 4;

/** One gallery, as each market sees it. */
export default function LanguageShowcase({
  content: c,
  decimal,
  translations,
}: {
  content: GalleryContent["languages"];
  decimal: string;
  translations: Record<Language, { ui: GalleryUi; library: Record<MediaId, MediaText> }>;
}) {
  const [language, setLanguage] = useState<Language>("ar");
  const { ui, library } = translations[language];
  const { dir, size, leading } = LANGUAGES[language];
  const rules: { icon: IconName; term: string; detail: string }[] = [
    { icon: dir, term: c.headers.direction, detail: c.direction[dir] },
    { icon: "wrap", term: c.headers.breaks, detail: c.breaks[language] },
    {
      icon: "type",
      term: c.headers.type,
      detail: fill(c.type, {
        size: Math.round(size * 100),
        leading: String(leading).replace(".", decimal),
      }),
    },
  ];

  return (
    <div className="gg-languages">
      <Choice
        legend={c.choose}
        options={LANGUAGE_LIST.map((value) => ({
          value,
          label: LANGUAGES[value].name,
          lang: LANGUAGES[value].tag,
        }))}
        value={language}
        onChange={setLanguage}
      />
      <div className="gg-languages__card" aria-live="polite">
        <p className="type-h4">{c.notes[language]}</p>
        <dl>
          {rules.map(({ icon, term, detail }) => (
            <div key={term}>
              <Icon name={icon} />
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="gg-preview">
        <Gallery
          slots={COMPOSITIONS[COUNT]}
          items={STARTING_MEDIA[COUNT].map((id) => ({ id, text: library[id] }))}
          ui={ui}
          language={language}
          name={LANGUAGES[language].name}
        />
      </div>
    </div>
  );
}
