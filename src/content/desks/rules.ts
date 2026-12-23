/** What the reconstructed screens do. Kept apart from React so it can be tested. */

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

/** The desks left on the floor of the example. */
export const FREE_DESKS = ["021", "002", "005", "011"] as const;

export const GUEST_LIMIT = 10;
