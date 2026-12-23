import { describe, expect, it } from "vitest";
import { afternoon, carStatus, chargeState, duration, freeCars, LATE_BY, nearestStart, NEXT_TRIP } from "./board";

describe("carpool key board", () => {
  it("has no car for the requested dates and offers the nearest free ones", () => {
    expect(freeCars(12)).toEqual([]);
    expect(nearestStart(12)).toBe(25);
    expect(freeCars(25)).toEqual(["compact2"]);
    expect(nearestStart(29)).toBe(26);
  });

  it("says when a car comes back, leaves or stays out", () => {
    expect(carStatus("compact1", 12)).toEqual({ kind: "back", day: 19 });
    expect(carStatus("estate", 14)).toEqual({ kind: "leaves", day: 16 });
    expect(carStatus("compact1", 25)).toEqual({ kind: "gone" });
  });

  it("follows the car from returned to ready", () => {
    expect([960, 980, 1100, 1110].map((now) => chargeState(now))).toEqual(["returned", "charging", "charging", "ready"]);
    expect([130, 60, 10].map(duration)).toEqual(["2 h 10 min", "1 h", "10 min"]);
  });

  it("is ready for the next person, unless it comes back late", () => {
    expect(afternoon().ready).toBeLessThanOrEqual(NEXT_TRIP);
    expect(afternoon(LATE_BY).ready).toBeGreaterThan(NEXT_TRIP);
    expect(chargeState(1110, afternoon(LATE_BY))).toBe("charging");
  });
});
