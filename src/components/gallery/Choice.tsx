"use client";

import { useId } from "react";

type ChoiceProps<T extends string | number> = {
  legend: string;
  options: readonly { value: T; label: string; lang?: string }[];
  /** Undefined when the current state matches none of the options. */
  value: T | undefined;
  onChange: (value: T) => void;
};

/** One choice among a few, as a row of native radio buttons. */
export default function Choice<T extends string | number>({
  legend,
  options,
  value,
  onChange,
}: ChoiceProps<T>) {
  const name = useId();
  return (
    <fieldset className="gg-choice">
      <legend>{legend}</legend>
      <div className="gg-choice__options">
        {options.map((option) => (
          <label key={option.value}>
            <input
              type="radio"
              name={name}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            <span lang={option.lang}>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
