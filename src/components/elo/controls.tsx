"use client";

import { useId } from "react";

/** The few controls the demos of this case share. */

export function Choice<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: readonly (readonly [id: T, label: string])[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="el-field" role="group" aria-label={legend}>
      <span className="case-label">{legend}</span>
      <span className="el-choice">
        {options.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={id === value} onClick={() => onChange(id)}>
            {label}
          </button>
        ))}
      </span>
    </div>
  );
}

export function Slider({
  label,
  value,
  shown,
  onChange,
  ...range
}: {
  label: string;
  value: number;
  /** The value with its unit. */
  shown: string;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div className="el-field">
      <label htmlFor={id} className="el-slider__label">
        <span className="case-label">{label}</span>
        <span className="el-slider__value">{shown}</span>
      </label>
      <input
        id={id}
        type="range"
        className="el-slider"
        value={value}
        aria-valuetext={shown}
        onChange={(event) => onChange(Number(event.target.value))}
        {...range}
      />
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
    <label className="el-toggle">
      <input type="checkbox" checked={on} onChange={(event) => onChange(event.target.checked)} />
      {label}
    </label>
  );
}
