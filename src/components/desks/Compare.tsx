"use client";

import { useId, useState } from "react";
import MockGuide from "@/components/case/MockGuide";
import { mockClass } from "@/components/mock/frame";

type Version = "found" | "improved";
type Pair<T> = Record<Version, T>;

/** The same screen in two versions. Both stay mounted, so switching loses nothing. */
export default function Compare({
  words,
  labels,
  captions,
  guide,
  found,
  improved,
}: {
  words: { view: string; found: string; improved: string; guide: string };
  labels: Pair<string>;
  captions: Pair<string>;
  guide: readonly string[];
  found: React.ReactNode;
  improved: React.ReactNode;
}) {
  const [version, setVersion] = useState<Version>("found");
  const captionId = useId();

  return (
    <figure className="dk-figure" aria-describedby={captionId}>
      <MockGuide title={words.guide} steps={guide} />
      <div className="dk-figure__bar">
        <span className="evidence-tag">{labels[version]}</span>
        <div className="dk-switch" role="group" aria-label={words.view}>
          {(["found", "improved"] as const).map((option) => (
            <button key={option} type="button" aria-pressed={version === option} onClick={() => setVersion(option)}>
              {words[option]}
            </button>
          ))}
        </div>
      </div>
      <div className={`dk-stage ${mockClass("desks")}`}>
        <div hidden={version !== "found"}>{found}</div>
        <div hidden={version !== "improved"}>{improved}</div>
      </div>
      <figcaption id={captionId} className="type-nota text-secondary">
        {captions[version]}
      </figcaption>
    </figure>
  );
}
