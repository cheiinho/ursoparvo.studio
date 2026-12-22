import { dataset } from "./dataset";
import { hourlyNext, hourlyPrevious, presentNames, sumField } from "./derive";

/**
 * The day on one sheet. Everything here is read from the authored dataset:
 * no threshold, no staffing need and no new number is worked out.
 */

/** Quarters that have actual contacts: the sheet runs from 08:00 to 11:00. */
export const LAST_TICK = dataset.quarters.filter((quarter) => quarter.actual !== null).length;

/** One dot stands for about this many contacts. */
export const PER_DOT = 4;

export const HOURS = hourlyPrevious().map(({ hour }) => hour);

export type SheetState = "steady" | "leaving" | "held" | "updating" | "updated";

export function clockAt(tick: number): string {
  const minutes = 8 * 60 + tick * 15;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

/** The illustrated checks fall on every half hour. */
export function lastCheck(tick: number): string {
  return clockAt(tick - (tick % 2));
}

/** `done` is false only while the new forecast is being drawn. */
export function stateAt(tick: number, allowed: boolean, done: boolean): SheetState {
  if (tick >= LAST_TICK) return allowed ? (done ? "updated" : "updating") : "held";
  return clockAt(tick) > dataset.affected.start ? "leaving" : "steady";
}

export function dots(contacts: number): number {
  return Math.round(contacts / PER_DOT);
}

export function nextHour(hour: string): string {
  return `${String(Number(hour.slice(0, 2)) + 1).padStart(2, "0")}:00`;
}

export function readHour(hour: string, tick: number, updated: boolean) {
  const end = nextHour(hour);
  const times = dataset.quarters.filter(({ time }) => time >= hour && time < end).map(({ time }) => time);
  const previous = sumField(times, "previous");
  const next = updated ? hourlyNext(hour) : null;
  return {
    end,
    previous,
    forecast: next ?? previous,
    changed: next !== null,
    /** Only a finished hour has a total. */
    actual: clockAt(tick) >= end && end <= clockAt(LAST_TICK) ? sumField(times, "actual") : null,
    names: presentNames(hour, end),
  };
}
