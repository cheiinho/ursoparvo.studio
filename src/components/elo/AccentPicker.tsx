"use client";

import { ACCENTS, type AccentId } from "@/content/elo/brand";

const IDS = Object.keys(ACCENTS) as AccentId[];

/** The nine colours a professional can give to their page. */
export default function AccentPicker({
  legend,
  names,
  value,
  onChange,
}: {
  legend: string;
  names: Record<AccentId, string>;
  value: AccentId;
  onChange: (value: AccentId) => void;
}) {
  return (
    <div className="el-field" role="group" aria-label={legend}>
      <span className="case-label">
        {legend}: {names[value]}
      </span>
      <span className="el-swatches">
        {IDS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === value}
            aria-label={names[id]}
            title={names[id]}
            style={{ background: ACCENTS[id] }}
            onClick={() => onChange(id)}
          />
        ))}
      </span>
    </div>
  );
}
