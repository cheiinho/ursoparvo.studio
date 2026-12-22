"use client";

import { useState } from "react";
import { COMPOSITIONS } from "@/content/gallery/layout";
import { STARTING_MEDIA } from "@/content/gallery/media";
import { LINES, type DemoContent, type GalleryContent, type Line } from "@/content/gallery/types";
import Choice from "./Choice";
import Gallery from "./Gallery";

const COUNT = 4;

/** One gallery, dressed for each line of the brand. */
export default function LineShowcase({
  content: c,
  ui,
}: {
  content: GalleryContent["lines"];
  ui: DemoContent;
}) {
  const [line, setLine] = useState<Line>("sport");
  return (
    <div className="gg-lines">
      <Choice
        legend={ui.chooseLine}
        options={LINES.map((value) => ({ value, label: ui.lines[value] }))}
        value={line}
        onChange={setLine}
      />
      <div className="gg-lines__card" data-line={line} aria-live="polite">
        <span className="gg-lines__swatch" aria-hidden="true" />
        <div>
          <p className="type-h4">{c.notes[line].title}</p>
          <p>{c.notes[line].detail}</p>
        </div>
      </div>
      <div className="gg-preview">
        <Gallery
          slots={COMPOSITIONS[COUNT]}
          items={STARTING_MEDIA[COUNT].map((id) => ({ id, text: ui.library[id] }))}
          ui={ui}
          language={ui.language}
          line={line}
        />
      </div>
    </div>
  );
}
