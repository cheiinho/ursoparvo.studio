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
    it(`matches the figures in the summary (${c.locale})`, () => {
      const [, , done] = c.opening.summary;
      assert.deepEqual(done.detail.match(/\d+/g), [
        c.scenarios.items.length,
        c.day.ui.days.length,
        c.card.items.reduce((sum, item) => sum + item.variants, 0),
        c.messages.items.length,
      ].map(String));
      assert.match(c.opening.disclosure, /anonymi[sz]|anonimiz/i);
    });

    it(`never seats a colleague at a free desk (${c.locale})`, () => {
      for (const person of c.day.ui.people) assert.ok(!FREE_DESKS.some((desk) => desk === person.desk));
    });

    it(`starts the guest list under the limit (${c.locale})`, () => {
      assert.ok(c.guests.ui.start < GUEST_LIMIT);
    });
  }

  it("links the rules and the what ifs to sections of the page", () => {
    for (const c of [desksPt, desksEn]) {
      const ids = c.contents.items.map((item) => item.id);
      for (const { target } of c.requirements.groups) assert.ok(ids.includes(target), target);
      for (const { look } of c.whatifs.items) assert.ok(look && ids.includes(look.target), look?.target);
    }
  });

  it("has the same emails, days and states in both languages", () => {
    const shape = (c: typeof desksPt) => ({
      emails: c.messages.items.map(({ tone, kind, details }) => [tone, kind, details.length]),
      days: c.day.ui.days.map((d) => [d.place, d.occupancy]),
      rules: c.requirements.groups.map((g) => [g.target, g.items.length]),
      whatifs: c.whatifs.items.map((item) => item.look?.target),
      states: c.card.items.map(({ day: d, variants }) => [d, variants]),
    });
    assert.deepEqual(shape(desksPt), shape(desksEn));
  });
});
