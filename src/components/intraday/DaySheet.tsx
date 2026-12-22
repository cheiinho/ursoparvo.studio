import type { CSSProperties } from "react";
import { dataset } from "@/content/intraday/dataset";
import { currentOf, isPresent } from "@/content/intraday/derive";
import { HOURS, LAST_TICK, dots, nextHour } from "@/content/intraday/sheet";
import type { IntradayContent } from "@/content/intraday/types";
import "./day-sheet.css";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const { quarters, people } = dataset;
const COLUMNS = quarters.length;
const TOP = 100;
const SWITCH = LAST_TICK;

/** A forecast is a step for each quarter hour, so the dots stack up to it. */
function steps(values: readonly number[], from = 0): string {
  return values
    .map((value, index) => `${index ? "V" : `M${from} `}${TOP - value}H${from + index + 1}`)
    .join("");
}

const plan = quarters.map(({ previous }) => previous);
/** Starts where the morning stops, so the plan reads as one line. */
const rest = steps(plan.slice(SWITCH), SWITCH).replace(/^M\d+ /, `M${SWITCH} ${TOP - plan[SWITCH - 1]}V`);
const fresh = quarters.slice(SWITCH).map(currentOf);
const lift = `${steps(fresh, SWITCH)}${plan
  .slice(SWITCH)
  .map((value, index) => ({ value, x: SWITCH + index }))
  .reverse()
  .map(({ value, x }) => `V${TOP - value}H${x}`)
  .join("")}Z`;

type Props = {
  content: IntradayContent;
  /** How many quarters of the day have happened. */
  tick?: number;
  updated?: boolean;
  hour?: string;
  onHour?: (hour: string) => void;
};

/** Contacts, plan and people on one time axis. Without `onHour` it is a picture. */
export default function DaySheet({ content, tick = LAST_TICK, updated = true, hour = "10:00", onHour }: Props) {
  const { sheet, chart, ui } = content;
  const at = HOURS.indexOf(hour);
  const end = nextHour(hour);

  return (
    <div
      className="ds-sheet"
      data-updated={updated || undefined}
      style={{ "--cols": COLUMNS, "--at": at, "--now": tick } as Vars}
    >
      <div className="ds-axis">
        <span className="ds-band" aria-hidden="true" />

        <div className="ds-plot" aria-hidden="true">
          {quarters.map(({ time, previous, actual }, index) => {
            if (actual === null || index >= tick) return <i key={time} />;
            const within = Math.min(dots(actual), dots(previous));
            return (
              <i key={time}>
                <b style={{ "--n": within } as Vars} />
                <b className="is-over" style={{ "--n": dots(actual) - within } as Vars} />
              </i>
            );
          })}
          <svg viewBox={`0 0 ${COLUMNS} ${TOP}`} preserveAspectRatio="none" focusable="false">
            <path className="ds-plan" d={steps(plan.slice(0, SWITCH))} />
            <path className="ds-plan ds-plan--rest" d={rest} />
            <g className="ds-new">
              <path className="ds-lift" d={lift} />
              <path className="ds-line" d={steps(fresh, SWITCH)} />
            </g>
          </svg>
          <span className="ds-now" />
        </div>

        {onHour ? (
          <div className="ds-hours" role="group" aria-label={sheet.hourLabel}>
            {HOURS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={item === hour}
                aria-label={`${item} ${ui.to} ${nextHour(item)}`}
                onClick={() => onHour(item)}
              >
                {item.slice(0, 2)}
                <span>:00</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="ds-hours" aria-hidden="true">
            {HOURS.map((item) => (
              <span key={item}>
                {item.slice(0, 2)}
                <span>:00</span>
              </span>
            ))}
          </div>
        )}

        <ul className="ds-people" aria-label={sheet.team}>
          {people.map((person) => (
            <li
              key={person.name}
              data-present={isPresent(person, hour, end) || undefined}
              style={
                {
                  "--from": Number(person.shiftStart.slice(0, 2)) - 8,
                  "--to": Math.min(Number(person.shiftEnd.slice(0, 2)) - 8, HOURS.length),
                } as Vars
              }
              data-on={Number(person.shiftEnd.slice(0, 2)) - 8 > HOURS.length || undefined}
            >
              <span>{person.name}</span>
              <small>
                {person.shiftStart} {ui.to} {person.shiftEnd}
              </small>
            </li>
          ))}
        </ul>
      </div>

      <ul className="ds-key" aria-label={sheet.keyLabel}>
        <li data-key="dot">{sheet.dot}</li>
        <li data-key="over">{sheet.over}</li>
        <li data-key="plan">{sheet.plan}</li>
        {updated ? <li data-key="new">{chart.newForecast}</li> : null}
      </ul>
    </div>
  );
}
