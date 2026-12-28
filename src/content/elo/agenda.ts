/**
 * The booking rules of elo, small enough to run on this page: a grid of 30 minutes,
 * only times that fit the service, and no two bookings at once.
 * Times are minutes since midnight.
 */
export type Service = { id: string; minutes: number; price: number };
export type Status = "confirmed" | "done" | "missed" | "cancelled";
export type Booking = {
  id: number;
  day: number;
  start: number;
  minutes: number;
  price: number;
  service: string;
  name: string;
  status: Status;
};

export const SERVICES: readonly Service[] = [
  { id: "simple", minutes: 35, price: 15 },
  { id: "gel", minutes: 60, price: 28 },
  { id: "feet", minutes: 45, price: 22 },
];

/** Morning and afternoon, with lunch between. */
export const WINDOWS: readonly (readonly [number, number])[] = [
  [600, 780],
  [840, 1080],
];

const STEP = 30;

/** A done or missed appointment has had its time. A cancelled one gives it back. */
const holds = (booking: Booking) => booking.status !== "cancelled";

export const overlaps = (bookings: readonly Booking[], day: number, start: number, minutes: number) =>
  bookings.some(
    (b) => holds(b) && b.day === day && start < b.start + b.minutes && start + minutes > b.start,
  );

export function freeTimes(bookings: readonly Booking[], day: number, minutes: number): number[] {
  return WINDOWS.flatMap(([open, close]) => {
    const starts: number[] = [];
    for (let at = open; at + minutes <= close; at += STEP) {
      if (!overlaps(bookings, day, at, minutes)) starts.push(at);
    }
    return starts;
  });
}

export const clock = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

export type Step = "service" | "time" | "details" | "done";

export type State = {
  step: Step;
  service?: string;
  day: number;
  start?: number;
  name: string;
  bookings: readonly Booking[];
  paused: boolean;
  /** Someone else took the time while the person was writing. */
  taken: boolean;
  /** The booking the person has just made. */
  mine?: number;
  nextId: number;
};

export type Action =
  | { type: "service"; id: string }
  | { type: "day"; day: number }
  | { type: "time"; start: number }
  | { type: "name"; name: string }
  | { type: "back" }
  | { type: "book" }
  | { type: "rival"; name: string }
  | { type: "pause"; paused: boolean }
  | { type: "status"; id: number; status: Status }
  | { type: "again" }
  | { type: "reset"; name: string; regulars: readonly string[] };

export const serviceOf = (id?: string) => SERVICES.find((service) => service.id === id);

const booking = (id: number, day: number, start: number, service: Service, name: string): Booking => ({
  id,
  day,
  start,
  minutes: service.minutes,
  price: service.price,
  service: service.id,
  name,
  status: "confirmed",
});

export function initial(name: string, regulars: readonly string[]): State {
  return {
    step: "service",
    day: 0,
    name,
    paused: false,
    taken: false,
    nextId: 4,
    bookings: [
      booking(1, 0, 600, SERVICES[0], regulars[0]),
      booking(2, 0, 870, SERVICES[1], regulars[1]),
      booking(3, 1, 660, SERVICES[2], regulars[2]),
    ],
  };
}

export function reduce(state: State, action: Action): State {
  const service = serviceOf(state.service);
  switch (action.type) {
    case "service":
      return { ...state, service: action.id, start: undefined, step: "time", taken: false };
    case "day":
      return { ...state, day: action.day, start: undefined, taken: false };
    case "time":
      return { ...state, start: action.start, step: "details", taken: false };
    case "name":
      return { ...state, name: action.name };
    case "back":
      return { ...state, step: state.step === "details" ? "time" : "service", start: undefined, taken: false };
    case "rival":
      if (!service || state.start === undefined) return state;
      if (overlaps(state.bookings, state.day, state.start, service.minutes)) return state;
      return {
        ...state,
        nextId: state.nextId + 1,
        bookings: [...state.bookings, booking(state.nextId, state.day, state.start, service, action.name)],
      };
    case "book": {
      if (!service || state.start === undefined || !state.name.trim() || state.paused) return state;
      // The page may be old: the time is checked again when the booking arrives
      if (overlaps(state.bookings, state.day, state.start, service.minutes)) {
        return { ...state, step: "time", start: undefined, taken: true };
      }
      return {
        ...state,
        step: "done",
        mine: state.nextId,
        nextId: state.nextId + 1,
        bookings: [
          ...state.bookings,
          booking(state.nextId, state.day, state.start, service, state.name.trim()),
        ],
      };
    }
    case "pause":
      return { ...state, paused: action.paused };
    case "status":
      return {
        ...state,
        bookings: state.bookings.map((b) => (b.id === action.id ? { ...b, status: action.status } : b)),
      };
    case "again":
      return { ...state, step: "service", service: undefined, start: undefined, mine: undefined, taken: false };
    case "reset":
      return initial(action.name, action.regulars);
  }
}
