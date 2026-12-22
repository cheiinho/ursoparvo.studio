"use client";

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
        {warnings.length ? `${title}: ${warnings.length}` : none}
      </p>
      {warnings.length ? (
        <ul>
          {warnings.map((warning) => (
            <li key={`${warning.tile} ${warning.field}`}>
              <button type="button" onClick={() => onGo(warning)}>
                {warning.text}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
