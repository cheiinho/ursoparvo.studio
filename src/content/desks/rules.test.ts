import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { desksEn } from "./en";
import { desksPt } from "./pt";
import { afterThirtyDays, book, cancel, dayStatus, DESKS, deskStatus, freeOn, type Day } from "./rules";

const day = (over: Partial<Day> = {}): Day => ({
  place: "open",
  needsDesk: true,
  desk: "021",
  booked: null,
  ...over,
});

describe("a day", () => {
  it("books a desk, or only the office when no desk is needed", () => {
    assert.equal(dayStatus(book(day())), "bookedDesk");
    assert.equal(dayStatus(book(day({ needsDesk: false }))), "bookedOffice");
  });

  it("still lets people in without a desk when the floor is full", () => {
    assert.equal(dayStatus(book(day({ place: "full" }))), "bookedOffice");
  });

  it("does not book a closed floor or a day booked elsewhere", () => {
    assert.equal(dayStatus(book(day({ place: "closed" }))), "closed");
    assert.equal(dayStatus(book(day({ place: "elsewhere" }))), "elsewhere");
  });

  it("goes back to where it was when cancelled", () => {
    assert.equal(dayStatus(cancel(book(day({ place: "full" })))), "full");
  });
});

describe("the fixed desk", () => {
  it("asks for 3 days to get it and 4 to keep it", () => {
    assert.equal(deskStatus("none", 2.9), "notEligible");
    assert.equal(deskStatus("none", 3), "eligible");
    assert.equal(deskStatus("assigned", 3), "warned");
    assert.equal(deskStatus("assigned", 4), "kept");
  });

  it("is lost only after the 30 days of the warning", () => {
    assert.equal(afterThirtyDays("assigned", 3.9), "removed");
    assert.equal(afterThirtyDays("assigned", 4), "assigned");
    assert.equal(afterThirtyDays("none", 1), "none");
  });
});

describe("the plan", () => {
  const open = (...taken: string[]) => ({ place: "open" as const, taken });

  it("offers only the desks free on every chosen day", () => {
    assert.deepEqual(freeOn([open(...DESKS.slice(2)), open("001")]), ["002"]);
    assert.deepEqual(freeOn([]), []);
    assert.deepEqual(freeOn([open(), { place: "full", taken: DESKS }]), []);
  });

  it("seats the colleagues at desks that are taken, and has a desk for the whole second week", () => {
    for (const c of [desksPt, desksEn]) {
      const { list, people } = c.day.improved;
      const days = list.filter((d) => d.place === "open");
      assert.equal(list.length, 10);
      for (const d of days) for (const p of people) assert.ok(d.taken.includes(p.desk), `${d.name} ${p.desk}`);
      assert.ok(freeOn(list.slice(5)).length > 0);
    }
  });
});

describe("the figures of the case", () => {
  it("match what the page lists, in both languages", () => {
    for (const c of [desksPt, desksEn]) {
      assert.equal(c.scenarios.items.length, 9);
      assert.equal(c.day.states.rows.flatMap((row) => row.counts).reduce((a, b) => a + b), 15);
      assert.equal(c.messages.map.rows.flatMap((row) => row.cells.flat()).length, 10);
      assert.match(c.cover.disclosure, /anonymi[sz]|anonimiz/i);
    }
  });
});
