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
import Gallery from "./Gallery";

/** Four tiles fit a screen, so the whole grid is in view when it mirrors. */
const COUNT = 4;

/** One gallery, as each market sees it. */
export default function LanguageShowcase({
  content: c,
  translations,
}: {
  content: GalleryContent["languages"];
  translations: Record<Language, { ui: GalleryUi; library: Record<MediaId, MediaText> }>;
}) {
  const [language, setLanguage] = useState<Language>("ar");
  const { ui, library } = translations[language];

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
      <p className="gg-languages__note gg-measure" aria-live="polite">
        {c.notes[language]}
      </p>
      <div className="gg-preview">
        <Gallery
          slots={COMPOSITIONS[COUNT]}
          items={STARTING_MEDIA[COUNT].map((id) => ({ id, text: library[id] }))}
          ui={ui}
          language={language}
        />
      </div>
    </div>
  );
}
