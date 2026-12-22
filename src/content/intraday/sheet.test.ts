import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { dataset } from "./dataset";
import { intradayEn } from "./en";
import { intradayPt } from "./pt";
import { HOURS, LAST_TICK, clockAt, lastCheck, readHour, stateAt } from "./sheet";

describe("the day on one sheet", () => {
  it("runs the morning from 08:00 to 11:00, where the actuals end", () => {
    assert.equal(clockAt(0), "08:00");
    assert.equal(clockAt(LAST_TICK), "11:00");
    assert.equal(HOURS.length, 9);
    assert.equal(lastCheck(9), "10:00");
    assert.equal(lastCheck(10), "10:30");
  });

  it("changes the forecast only at 11:00, and only when the queue allows it", () => {
    for (let tick = 0; tick < LAST_TICK; tick++) {
      assert.equal(stateAt(tick, true, true), clockAt(tick) > "10:00" ? "leaving" : "steady");
    }
    assert.equal(stateAt(LAST_TICK, true, false), "updating");
    assert.equal(stateAt(LAST_TICK, true, true), "updated");
    assert.equal(stateAt(LAST_TICK, false, true), "held");
  });

  it("reads each hour from the dataset and never totals an unfinished one", () => {
    const affected = readHour(dataset.affected.start, LAST_TICK, true);
    assert.deepEqual([affected.forecast, affected.actual, affected.names.length], [260, 338, 5]);
    assert.equal(affected.changed, false);
    assert.equal(readHour("10:00", 10, false).actual, null);
    assert.equal(readHour("11:00", LAST_TICK, true).forecast, 346);
    assert.equal(readHour("11:00", LAST_TICK, false).forecast, 266);
    assert.equal(readHour("11:00", LAST_TICK, true).actual, null);
    assert.equal(readHour("16:00", LAST_TICK, true).names.includes("Ana Varela"), false);
  });

  it("says something for every state, in both languages", () => {
    for (const { sheet } of [intradayEn, intradayPt]) {
      for (const state of ["steady", "leaving", "held", "updating", "updated"] as const) {
        assert.ok(sheet.states[state].title && sheet.states[state].detail);
      }
    }
  });
});
