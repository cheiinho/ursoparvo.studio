"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { KioskContent } from "@/content/kiosk/types";
import { fill, KIOSK_TEXT } from "@/content/kiosk/kiosk";
import { finished, PRICES, type Fault, type Sale, type SaleAction } from "@/content/kiosk/sale";
import type { Lang } from "@/lib/i18n";
import KioskIcon from "./KioskIcon";
import Screen, { MENU } from "./Screen";
import Stages, { usePlaying, type PlayText } from "./Stages";
import { useMachine } from "./useMachine";
import { Cross } from "./Wire";

const SCENES: readonly (Fault | null)[] = [null, "offline", "jam", "power"];
const STEP_MS = 2000;

/** What someone who has never seen the machine would do next. */
function guide(sale: Sale): { finger: string; action: SaleAction } | null {
  switch (sale.view) {
    case "start":
      return { finger: "main", action: { type: "start" } };
    case "choose":
      if (sale.basket[0] === 0) return { finger: "act-0", action: { type: "add", product: 0 } };
      if (sale.basket[2] === 0) return { finger: "pic-2", action: { type: "see", product: 2 } };
      return { finger: "main", action: { type: "checkout" } };
    case "look":
      return { finger: "main", action: { type: "add", product: sale.chosen } };
    case "pay":
      return sale.payment === "ready" || sale.payment === "cancelled" ? { finger: "main", action: { type: "tap" } } : null;
    case "collect":
      return finished(sale) ? { finger: "other", action: { type: "collect" } } : null;
  }
}

/** Two of each on every shelf: across on a wide sheet, in a row above the hatch on a phone. */
const shelf = (row: number, column: number): CSSProperties =>
  ({ "--x": 10 + column * 16.5, "--y": 13 + row * 31.5, "--mx": 4 + row * 18.5 + column * 2, "--my": 139 - column * 1.5 }) as CSSProperties;

/** The whole machine, to be used: shelves, screen, card reader and hatch. */
export default function Purchase({ text: t, play, lang: pageLang }: { text: KioskContent["demo"]; play: PlayText; lang: Lang }) {
  const [scene, setScene] = useState(0);
  const { sheet, playing, running, watched, setPlaying } = usePlaying();
  const { sale, dispatch, prefs, toggle, setPanel, caption, screen } = useMachine({ prices: PRICES, lang: pageLang, watched });
  const { send, lang } = screen;
  const next = running ? guide(sale) : null;

  useEffect(() => {
    if (!running) return;
    const move = guide(sale);
    if (!move) return;
    // A fault happens once, so the next round sets it up again
    const action: SaleAction = move.action.type === "collect" && SCENES[scene] ? { type: "scene", fault: SCENES[scene] } : move.action;
    const timer = setTimeout(() => dispatch(action), STEP_MS);
    return () => clearTimeout(timer);
  }, [running, sale, scene, dispatch]);

  const words = KIOSK_TEXT[lang];
  const paying = sale.view === "pay" && sale.payment !== "checking" && sale.payment !== "unknown";
  const done = finished(sale);
  /** The unit that left each shelf, if any did. */
  const outOf = (product: number) => sale.units.filter((unit) => unit.product === product && unit.status === "out").length;
  const stuckIn = (product: number) => sale.units.some((unit) => unit.product === product && unit.status === "stuck");
  const pick = (index: number) => {
    setScene(index);
    setPanel(null);
    dispatch({ type: "scene", fault: SCENES[index] });
  };

  return (
    <figure ref={sheet} className="by-drawing">
      <div className="by-sheet by-sheet--machine" onPointerDown={() => setPlaying(false)} onKeyDown={() => setPlaying(false)}>
        <div className="by-machine">
          <div className="by-machine__glass" />
          {MENU.map((row) => (
            <span key={row} className="by-machine__shelf" style={shelf(row, 0)} data-on={sale.basket[row] > 0 || undefined}>
              {`A${row + 1}`}
            </span>
          ))}
          {MENU.flatMap((row) =>
            [1, 0].map((column) => {
              const gone = column === 0 ? outOf(row) > 0 : outOf(row) > 1;
              return (
                <button
                  key={`${row}-${column}`}
                  type="button"
                  className="by-machine__product"
                  style={shelf(row, column)}
                  data-gone={gone || undefined}
                  // The one in front is the first to go
                  data-stuck={(column === outOf(row) && stuckIn(row)) || undefined}
                  // The one in front speaks for its shelf
                  tabIndex={column ? -1 : undefined}
                  aria-hidden={column ? true : undefined}
                  aria-label={fill(words.see, { product: words.products[row].title })}
                  disabled={sale.view === "collect" || (sale.view === "pay" && !paying)}
                  onClick={() => send({ type: "see", product: row })}
                >
                  <Cross />
                </button>
              );
            }),
          )}
          <div className="by-machine__screen">
            <Screen
              {...screen}
              onPref={toggle}
              finger={next?.finger}
            />
          </div>
          <button type="button" className="by-machine__reader" data-ask={paying || undefined} disabled={!paying} onClick={() => send({ type: "tap" })}>
            <KioskIcon name="contactless" />
            {t.reader}
          </button>
          <button type="button" className="by-machine__hatch" data-ask={done || undefined} disabled={!done} onClick={() => send({ type: "collect" })}>
            <span>{t.hatch}</span>
          </button>
          {(["glass", "hatch", "screen", "reader"] as const).map((piece) => (
            <p key={piece} className="by-machine__note" data-piece={piece}>
              {t.notes[piece]}
            </p>
          ))}
        </div>
        <p ref={caption} className="by-caption" hidden={!prefs.voice} aria-hidden="true" />
      </div>
      <Stages
        items={t.scenes.map(({ title }) => title)}
        current={scene}
        onPick={pick}
        playing={playing}
        running={running}
        onPlay={() => {
          setPanel(null);
          setPlaying(!playing);
        }}
        text={play}
      />
      <figcaption className="type-nota text-secondary">{t.scenes[scene].detail}</figcaption>
    </figure>
  );
}
