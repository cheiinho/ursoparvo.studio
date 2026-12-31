"use client";

import type { Brand } from "@/content/kiosk/brands";
import { euros, KIOSK_TEXT, type KioskLang } from "@/content/kiosk/kiosk";
import { initialMachine, reduce, type Action, type Format, type Machine } from "@/content/kiosk/machine";
import Frame from "./Frame";
import type { Ctx } from "./screens";

const PAID: Action[] = [
  { type: "pay", method: "card" },
  { type: "present" },
  { type: "settle" },
  { type: "drop" },
  { type: "drop" },
  { type: "drop" },
];

/** The five moments of a purchase, reached the way a person reaches them. */
const PATH: Record<Format, readonly Action[][]> = {
  portrait: [
    [],
    [{ type: "go", screen: { name: "home" } }, { type: "add", id: "cola" }],
    [{ type: "go", screen: { name: "product", id: "vinegar" } }],
    [{ type: "add", id: "vinegar" }, { type: "go", screen: { name: "basket" } }],
    PAID,
  ],
  landscape: [
    [],
    [{ type: "go", screen: { name: "home" } }, { type: "add", id: "burger" }],
    [{ type: "go", screen: { name: "product", id: "fries" } }],
    [{ type: "add", id: "fries" }, { type: "go", screen: { name: "basket" } }],
    PAID,
  ],
};

const startOf = (format: Format): Machine => ({
  ...initialMachine(format === "portrait" ? "vending" : "restaurant"),
  format,
});

export const machineAt = (format: Format, step: number): Machine =>
  PATH[format].slice(0, step + 1).flat().reduce(reduce, startOf(format));

/** The menu before anything is chosen, with the campaign where the basket will be. */
export const menuAt = (format: Format): Machine =>
  reduce(startOf(format), { type: "go", screen: { name: "home" } });

const nothing = () => {};

/** One screen that nobody can touch: its structure, or the same structure in the brand of an operator. */
export default function Still({
  m,
  lang,
  brand,
  live = false,
}: {
  m: Machine;
  lang: KioskLang;
  brand?: Brand;
  /** Draws itself in, instead of standing still. */
  live?: boolean;
}) {
  const t = KIOSK_TEXT[lang];
  const c: Ctx = { m, dispatch: nothing, t, lang, money: (cents) => euros(cents, lang) };
  return (
    <div
      className="by-screen by-still"
      data-format={m.format}
      data-theme="light"
      data-brand={brand}
      data-live={live || undefined}
      lang={lang}
      inert
    >
      <div className="by-stage">
        <Frame
          c={c}
          tools={[
            { icon: "access", name: t.tools.access, run: nothing },
            { icon: "language", name: t.tools.language, run: nothing },
            { icon: "help", name: t.tools.help, run: nothing },
            { icon: "home", name: t.tools.home, run: nothing },
          ]}
        />
      </div>
    </div>
  );
}
