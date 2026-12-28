import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "vitest";
import { freeTimes, initial, reduce, SERVICES, type Action, type State } from "./agenda";
import { ACCENTS, COLOURS, contrast, verdict } from "./brand";
import { eloEn } from "./en";
import { COMMITS, stageDays, sumOf, TESTS, TOTAL } from "./history";
import { deposit, FREE_LIMIT, monthlyCost, PLANS, timeSpent } from "./pricing";
import { eloPt } from "./pt";
import { review } from "./voice";

const start = () => initial("Ana", ["A", "B", "C"]);
const play = (state: State, ...actions: Action[]) => actions.reduce(reduce, state);

/** The same fields and the same number of items, whatever the words. */
const shape = (value: unknown): unknown =>
  Array.isArray(value)
    ? value.map(shape)
    : value && typeof value === "object"
      ? Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]))
      : typeof value;

describe("the diary of elo", () => {
  it("offers only times that fit the service and are free", () => {
    const { bookings } = start();
    // 10:00 to 10:35 is taken, lunch starts at 13:00
    assert.deepEqual(freeTimes(bookings, 0, 60).filter((at) => at < 780), [660, 690, 720]);
    assert.ok(freeTimes([], 0, 35).every((at) => at + 35 <= 780 || at >= 840));
  });

  it("lets one booking start when another ends", () => {
    const { bookings } = play(start(), { type: "service", id: "gel" }, { type: "day", day: 2 }, { type: "time", start: 600 }, { type: "book" });
    assert.ok(freeTimes(bookings, 2, 60).includes(660));
    assert.ok(!freeTimes(bookings, 2, 60).includes(630));
  });

  it("refuses a time someone else took, and keeps the name", () => {
    const state = play(
      start(),
      { type: "service", id: "simple" },
      { type: "time", start: 660 },
      { type: "name", name: "Sofia" },
      { type: "rival", name: "Carla" },
      { type: "book" },
    );
    assert.equal(state.step, "time");
    assert.equal(state.taken, true);
    assert.equal(state.name, "Sofia");
    assert.equal(state.bookings.filter((b) => b.start === 660 && b.day === 0).length, 1);
  });

  it("gives the time back when a booking is cancelled", () => {
    const state = play(start(), { type: "status", id: 1, status: "cancelled" });
    assert.ok(freeTimes(state.bookings, 0, 35).includes(600));
  });

  it("takes no booking while paused or without a name", () => {
    const ready = play(start(), { type: "service", id: "simple" }, { type: "time", start: 660 });
    assert.equal(play(ready, { type: "pause", paused: true }, { type: "book" }).step, "details");
    assert.equal(play(ready, { type: "name", name: "  " }, { type: "book" }).step, "details");
  });

  it("has a name in both languages for every service", () => {
    for (const { services } of [eloPt.prototype, eloEn.prototype]) {
      assert.deepEqual(Object.keys(services), SERVICES.map(({ id }) => id));
    }
  });
});

describe("the sums of elo", () => {
  it("match the calculator of the product", () => {
    assert.deepEqual(timeSpent(30), { hours: 13, afternoons: 3 });
  });

  it("show the first model weighing more on a small business", () => {
    const small = monthlyCost({ bookings: 70, ticket: 15, newShare: 0 });
    const large = monthlyCost({ bookings: 300, ticket: 50, newShare: 0 });
    assert.ok(small.shares.fee > large.shares.fee);
  });

  it("charge nothing up to 30 bookings", () => {
    assert.equal(monthlyCost({ bookings: 30, ticket: 20, newShare: 50 }).costs.flat, 0);
    assert.equal(monthlyCost({ bookings: 40, ticket: 20, newShare: 50 }).costs.flat, 14.95);
  });

  it("give a fifth off the yearly plans", () => {
    for (const { monthly, yearly } of PLANS.filter((plan) => plan.monthly)) {
      assert.equal(Math.round((1 - yearly / (monthly * 12)) * 100), 20);
    }
  });

  it("account for every euro of an appointment", () => {
    assert.deepEqual(deposit(60, 25, true), { paid: 15, fee: 0.46, onSite: 45, kept: 59.54, lost: 0 });
    assert.deepEqual(deposit(60, 25, false), { paid: 15, fee: 0.46, onSite: 0, kept: 14.54, lost: 45 });
    assert.deepEqual(deposit(60, 0, false), { paid: 0, fee: 0, onSite: 0, kept: 0, lost: 60 });
  });
});

describe("the brand of elo", () => {
  it("has the contrast the text says", () => {
    assert.equal(Math.floor(contrast(COLOURS.white, COLOURS.coral) * 10) / 10, 3.1);
    assert.equal(Math.floor(contrast(COLOURS.white, COLOURS.cta) * 10) / 10, 4.5);
    assert.equal(verdict(4.49), "large");
  });

  it("lets a professional choose only colours that take white text", () => {
    for (const [id, colour] of Object.entries(ACCENTS)) {
      assert.ok(contrast(COLOURS.white, colour) >= 4.5, `${id} ${contrast(COLOURS.white, colour)}`);
    }
  });

  it("follows its own voice guide in the lines it shows", () => {
    const { pairs, posters } = eloPt.voice;
    const lines = [...Object.values(posters).map(({ lines }) => lines.join(" ")), eloPt.uses.window.lines.join(" "), ...pairs.map(({ after }) => after)];
    for (const line of lines) assert.deepEqual(review(line), [], line);
    assert.ok(review("A plataforma completa para gerir o seu negócio").length >= 3);
    assert.ok(review("Uma experiência intuitiva para o utilizador").some(({ rule }) => rule === "formal"));
    assert.deepEqual(review("A gerência abre às nove"), []);
  });

  it("has every picture it asks for", () => {
    const pictures = Object.keys(eloPt.voice.posters).map((trade) => `poster-${trade}`).concat("window", "cards");
    const files = ["idea", "type", "hands", "film", ...pictures.flatMap((name) => [`${name}-pt`, `${name}-en`])];
    for (const file of files) assert.ok(existsSync(`public/images/elo/${file}.webp`), file);
    assert.ok(existsSync("public/elo/elo-filme.mp4"));
  });
});

describe("the figures of the elo case", () => {
  it("are the ones in the history", () => {
    assert.equal(TOTAL, 703);
    assert.equal(stageDays.reduce((sum, days) => sum + sumOf(days), 0), TOTAL);
    const first = Date.parse(COMMITS[0][0]);
    const last = Date.parse(COMMITS[COMMITS.length - 1][0]);
    const weeks = Math.round((last - first) / 6048e5);
    for (const { cover, ai } of [eloPt, eloEn]) {
      assert.deepEqual(cover.numbers.map(({ value }) => value), ["0", "0%", String(FREE_LIMIT), String(weeks)]);
      assert.ok(ai.steps.some(({ detail }) => detail.includes(String(TESTS))));
      assert.equal(ai.log.stages.length, stageDays.length);
    }
  });

  it("count the messages the title promises", () => {
    // "Nove mensagens", "Nine messages"
    for (const { need } of [eloPt, eloEn]) assert.equal(need.chat.before.length, 9);
  });

  it("say the same in both languages", () => {
    assert.deepEqual(shape(eloEn), shape(eloPt));
    assert.deepEqual(eloEn.ai.game.items.map(({ stays }) => stays), eloPt.ai.game.items.map(({ stays }) => stays));
  });
});
