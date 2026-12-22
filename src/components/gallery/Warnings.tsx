"use client";

import Icon from "@/components/case/Icon";

export type Warning = {
  /** Tile it is about, from 0. */
  tile: number;
  text: string;
  /** Id of the field that solves it. */
  field: string;
};

type WarningsProps = {
  warnings: readonly Warning[];
  title: string;
  none: string;
  onGo: (warning: Warning) => void;
};

/** What needs attention before publishing. Each line leads to the field that solves it. */
export default function Warnings({ warnings, title, none, onGo }: WarningsProps) {
  return (
    <div className="gg-warnings">
      <p className="case-label" role="status">
        <Icon name={warnings.length ? "alert" : "check"} inline />{" "}
        {warnings.length ? `${title}: ${warnings.length}` : none}
      </p>
      {warnings.length ? (
        <ul>
          {warnings.map((warning) => (
            <li key={`${warning.tile} ${warning.field}`}>
              <button type="button" onClick={() => onGo(warning)}>
                {warning.text}{" "}
                <Icon name="arrow" inline />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
