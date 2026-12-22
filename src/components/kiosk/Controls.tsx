"use client";

import { useStore } from "./store";
import KioskIcon from "./KioskIcon";

export function Choice<T extends string>({
  legend,
  options,
  names,
  value,
  onChange,
}: {
  legend: string;
  options: readonly T[];
  names: Record<T, string>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="by-field" role="group" aria-label={legend}>
      <span>{legend}</span>
      <span className="by-choice">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === value}
            onClick={() => onChange(option)}
          >
            {names[option]}
          </button>
        ))}
      </span>
    </div>
  );
}

/** Several at once, unlike a choice. */
export function Several<T extends string>({
  legend,
  options,
  names,
  value,
  onChange,
}: {
  legend: string;
  options: readonly T[];
  names: Record<T, string>;
  value: readonly T[];
  onChange: (value: readonly T[]) => void;
}) {
  return (
    <div className="by-field" role="group" aria-label={legend}>
      <span>{legend}</span>
      <span className="by-checks">
        {options.map((option) => (
          <label key={option}>
            <input
              type="checkbox"
              checked={value.includes(option)}
              onChange={() =>
                onChange(
                  options.filter((o) => (o === option ? !value.includes(o) : value.includes(o))),
                )
              }
            />
            {names[option]}
          </label>
        ))}
      </span>
    </div>
  );
}

export function Toggle({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <label className="by-field">
      <span>{label}</span>
      <input type="checkbox" checked={on} onChange={(event) => onChange(event.target.checked)} />
    </label>
  );
}

export function PublishBar() {
  const { t, state, publish } = useStore();
  return (
    <footer className="by-publish">
      <p className="type-nota" role="status">
        {t.publishing[state]}
      </p>
      <button
        type="button"
        className="by-key by-key--strong"
        disabled={state !== "changes"}
        onClick={publish}
      >
        <KioskIcon name="upload" />
        {t.publish}
      </button>
    </footer>
  );
}
