/** What the reconstructed screens do. Kept apart from React so it can be tested. */

/* ——— One day ——— */

export type Place = "open" | "full" | "closed" | "elsewhere";

export type Day = {
  place: Place;
  /** Whether the person wants a desk or only access to the office. */
  needsDesk: boolean;
  desk: string;
  booked: "desk" | "office" | null;
};

export type DayStatus = "available" | "full" | "closed" | "elsewhere" | "bookedDesk" | "bookedOffice";

export function dayStatus(day: Day): DayStatus {
  if (day.booked) return day.booked === "desk" ? "bookedDesk" : "bookedOffice";
  return day.place === "open" ? "available" : day.place;
}

/** A full floor still lets people in, without a desk. A closed one does not. */
export function book(day: Day): Day {
  if (day.booked || day.place === "closed" || day.place === "elsewhere") return day;
  return { ...day, booked: day.place === "open" && day.needsDesk ? "desk" : "office" };
}

export const cancel = (day: Day): Day => ({ ...day, booked: null });

/* ——— The fixed desk ——— */

/** Days a week, on average over the last 30 days. */
export const TO_GET = 3;
export const TO_KEEP = 4;

export type DeskStage = "none" | "assigned" | "removed";
export type DeskStatus = "notEligible" | "eligible" | "kept" | "warned" | "removed";

export function deskStatus(stage: DeskStage, presence: number): DeskStatus {
  if (stage === "removed") return "removed";
  if (stage === "assigned") return presence >= TO_KEEP ? "kept" : "warned";
  return presence >= TO_GET ? "eligible" : "notEligible";
}

/** Thirty days later: below the rule, the desk goes. */
export function afterThirtyDays(stage: DeskStage, presence: number): DeskStage {
  return stage === "assigned" && presence < TO_KEEP ? "removed" : stage;
}

/* ——— Guests ——— */

export const GUEST_LIMIT = 10;

/* ——— The floor plan of the improved version ——— */

/** Desks 001 to 024, in four rows of six. */
export const DESKS: readonly string[] = Array.from({ length: 24 }, (_, i) =>
  String(i + 1).padStart(3, "0"),
);

export type PlanDay = { place: Place; taken: readonly string[] };

/** The desks free on every one of the chosen days. */
export function freeOn(days: readonly PlanDay[]): readonly string[] {
  if (days.length === 0 || days.some((day) => day.place !== "open")) return [];
  return DESKS.filter((desk) => days.every((day) => !day.taken.includes(desk)));
}
