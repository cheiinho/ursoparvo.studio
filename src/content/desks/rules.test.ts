import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { desksEn } from "./en";
import { desksPt } from "./pt";
import { book, cancel, dayStatus, FREE_DESKS, GUEST_LIMIT, type Day } from "./rules";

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

describe("the content of the case", () => {
  for (const c of [desksPt, desksEn]) {
    it(`matches the figures on the cover (${c.locale})`, () => {
      assert.deepEqual(
        c.cover.numbers.map((n) => n.value),
        [
          c.scenarios.items.length,
          c.day.ui.days.length,
          c.card.items.reduce((sum, item) => sum + item.variants, 0),
          c.messages.items.length,
        ].map(String),
      );
      assert.match(c.cover.disclosure, /anonymi[sz]|anonimiz/i);
    });

    it(`never seats a colleague at a free desk (${c.locale})`, () => {
      for (const person of c.day.ui.people) assert.ok(!FREE_DESKS.some((desk) => desk === person.desk));
    });

    it(`starts the guest list under the limit (${c.locale})`, () => {
      assert.ok(c.guests.ui.start < GUEST_LIMIT);
    });
  }

  it("has the same emails, days and states in both languages", () => {
    const shape = (c: typeof desksPt) => ({
      emails: c.messages.items.map(({ tone, kind, details }) => [tone, kind, details.length]),
      days: c.day.ui.days.map((d) => [d.place, d.occupancy]),
      states: c.card.items.map(({ day: d, variants }) => [d, variants]),
    });
    assert.deepEqual(shape(desksPt), shape(desksEn));
  });
});
