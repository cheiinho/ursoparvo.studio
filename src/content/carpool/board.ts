/**
 * Illustrative data for the explored Carpool screens. The dates belong to a
 * fictional year (1 October is a Tuesday), the same one as the calendar.
 */

export type CarId = "compact1" | "compact2" | "estate" | "car07";
type FleetId = Exclude<CarId, "car07">;

export const FIRST_DAY = 10;
export const LAST_DAY = 31;
export const TRIP_DAYS = 3;
export const LAST_START = LAST_DAY - TRIP_DAYS + 1;
export const DAYS = Array.from({ length: LAST_DAY - FIRST_DAY + 1 }, (_, i) => FIRST_DAY + i);

/** Days in October when each car is taken, both ends included. */
export const FLEET: readonly { id: FleetId; busy: readonly (readonly [number, number])[] }[] = [
  { id: "compact1", busy: [[10, 18], [20, 31]] },
  { id: "compact2", busy: [[10, 15], [17, 24], [29, 31]] },
  { id: "estate", busy: [[10, 13], [16, 31]] },
];

const isBusy = (car: FleetId, day: number) =>
  FLEET.some(({ id, busy }) => id === car && busy.some(([from, to]) => day >= from && day <= to));

/** 5 October is a Saturday. */
export const isWeekend = (day: number) => day % 7 === 5 || day % 7 === 6;

export type CarStatus = { kind: "free" | "back" | "leaves" | "gone"; day?: number };

/** What the hook says about a car for a trip that starts on `start`. */
export function carStatus(car: FleetId, start: number): CarStatus {
  if (isBusy(car, start)) {
    const day = DAYS.find((d) => d > start && !isBusy(car, d));
    return day ? { kind: "back", day } : { kind: "gone" };
  }
  const day = DAYS.find((d) => d > start && d < start + TRIP_DAYS && isBusy(car, d));
  return day ? { kind: "leaves", day } : { kind: "free" };
}

export const freeCars = (start: number): FleetId[] =>
  FLEET.map(({ id }) => id).filter((id) => carStatus(id, start).kind === "free");

/** The closest first day on which some car is free for the whole trip. */
export function nearestStart(start: number): number {
  return DAYS.filter((day) => day <= LAST_START && freeCars(day).length > 0).reduce((best, day) =>
    Math.abs(day - start) < Math.abs(best - start) ? day : best,
  );
}

/** One afternoon of Car 07, in minutes after midnight. */
export const CHARGE = { returned: 960, plugged: 980, ready: 1110, end: 1140 } as const;
/** The next person booked Car 07 from 19:00. */
export const NEXT_TRIP = 1140;
export const LATE_BY = 60;

/** The same afternoon when the car comes back `late` minutes after it should. */
export const afternoon = (late = 0) => ({
  returned: CHARGE.returned + late,
  plugged: CHARGE.plugged + late,
  ready: CHARGE.ready + late,
  end: CHARGE.end + late,
});

export type ChargeState = "returned" | "charging" | "ready";

export const chargeState = (now: number, day = afternoon()): ChargeState =>
  now < day.plugged ? "returned" : now < day.ready ? "charging" : "ready";

export const clock = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

export function duration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours ? `${hours} h` : "", rest ? `${rest} min` : ""].filter(Boolean).join(" ");
}
