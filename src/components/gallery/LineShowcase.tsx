"use client";

import { useState } from "react";
import { COMPOSITIONS } from "@/content/gallery/layout";
import { THEME_MEDIA } from "@/content/gallery/media";
import { LINES, type DemoContent, type GalleryContent, type Line } from "@/content/gallery/types";
import Choice from "./Choice";
import Gallery from "./Gallery";

/** The same gallery on a page of each sub-brand, taking on its theme. */
export default function LineShowcase({
  content: c,
  ui,
}: {
  content: GalleryContent["lines"];
  ui: DemoContent;
}) {
  const [line, setLine] = useState<Line>("sport");
  const theme = c.themes[line];
  return (
    <div className="gg-lines">
      <Choice
        legend={ui.chooseLine}
        options={LINES.map((value) => ({ value, label: ui.lines[value] }))}
        value={line}
        onChange={setLine}
      />
      <p className="text-secondary" aria-live="polite">
        {theme.note}
      </p>
      <div className="gg-theme" data-line={line}>
        <div className="gg-theme__intro">
          <h3>{theme.title}</h3>
          <p>{theme.body}</p>
        </div>
        <div className="gg-preview">
          <Gallery
            key={line}
            slots={COMPOSITIONS[4]}
            items={THEME_MEDIA[line].map((id, index) => ({
              id,
              text: { ...theme.texts[index], alt: ui.library[id].alt },
            }))}
            ui={ui}
            language={ui.language}
            name={ui.lines[line]}
            line={line}
          />
        </div>
      </div>
    </div>
  );
}
