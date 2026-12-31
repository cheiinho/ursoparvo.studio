"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { KioskContent } from "@/content/kiosk/types";
import { contrast, MIN_CONTRAST } from "@/content/kiosk/contrast";
import { fill, KIOSK_TEXT, money } from "@/content/kiosk/kiosk";
import { PRICES, type PerProduct } from "@/content/kiosk/sale";
import type { Lang } from "@/lib/i18n";
import KioskIcon from "./KioskIcon";
import Screen, { MENU } from "./Screen";
import Stages, { usePlaying, type PlayText } from "./Stages";
import { useMachine } from "./useMachine";
import { Cross } from "./Wire";

type Setup = { menu: readonly number[]; prices: PerProduct; tone: number };
const FIRST: Setup = { menu: MENU, prices: PRICES, tone: 4 };
const TABS = ["screen", "management", "ads"] as const;
const FROM = { view: "choose" } as const;
const LINE_MS = 700;
const STEP_MS = 2400;
const PRICE = { step: 10, min: 50, max: 300 };

/** A grey from black, 0, to white, 100. */
const grey = (tone: number) => `#${Math.round(tone * 2.55).toString(16).padStart(2, "0").repeat(3)}`;
const readable = (tone: number) => contrast(grey(tone), "#ffffff") >= MIN_CONTRAST;
const raise = (menu: readonly number[], at: number) => menu.map((id, i) => (i === at - 1 ? menu[at] : i === at ? menu[at - 1] : id));

/** What each tab does by itself while it plays, one change after another. */
const DEMO: Record<(typeof TABS)[number], readonly ((was: Setup) => Setup)[]> = {
  screen: [(was) => ({ ...was, menu: [0, 2, 1, 3] }), (was) => ({ ...was, menu: [2, 0, 1, 3] }), (was) => ({ ...was, menu: MENU })],
  management: [(was) => ({ ...was, prices: [90, 120, 100, 110] }), (was) => ({ ...was, prices: [90, 120, 80, 110] }), (was) => ({ ...was, prices: PRICES })],
  ads: [(was) => ({ ...was, tone: 30 }), (was) => ({ ...was, tone: 62 }), (was) => ({ ...was, tone: FIRST.tone })],
};

/** What the operator changes on the left travels along the line and lands on the machine. */
export default function Office({ text: t, play, lang: pageLang }: { text: KioskContent["platform"]["drawing"]; play: PlayText; lang: Lang }) {
  const [desk, setDesk] = useState(FIRST);
  const [machine, setMachine] = useState(FIRST);
  const [tab, setTab] = useState(0);
  const [turn, setTurn] = useState(0);
  const { sheet, playing, running, watched, setPlaying } = usePlaying();
  const { sale, dispatch, prefs, toggle, setPanel, caption, screen } = useMachine({ prices: machine.prices, lang: pageLang, from: FROM, watched });
  const names = KIOSK_TEXT[pageLang].products;
  const good = readable(desk.tone);
  const ratio = contrast(grey(desk.tone), "#ffffff");
  const id = TABS[tab];
  const sent = good ? desk : { ...desk, tone: machine.tone };
  // Nothing changes under someone who is already paying
  const paying = sale.view === "pay" || sale.view === "collect";
  const travelling = !paying && JSON.stringify(sent) !== JSON.stringify(machine);

  // It takes a moment to arrive, so the change can be followed
  const arriving = useRef(sent);
  useEffect(() => {
    arriving.current = sent;
  });
  useEffect(() => {
    if (!travelling) return;
    const timer = setTimeout(() => setMachine(arriving.current), LINE_MS);
    return () => clearTimeout(timer);
  }, [travelling, desk]);

  const show = (next: number) => {
    setTab(next);
    setTurn(0);
    // An advert is only on while nobody is buying
    setPanel(null);
    dispatch({ type: "scene", fault: null });
    if (TABS[next] !== "ads") dispatch({ type: "start" });
  };

  const showNext = useRef(show);
  useEffect(() => {
    showNext.current = show;
  });
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      const moves = DEMO[TABS[tab]];
      if (turn < moves.length) {
        setDesk(moves[turn]);
        setTurn(turn + 1);
      } else showNext.current((tab + 1) % TABS.length);
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [running, tab, turn]);

  const change = (next: Partial<Setup>) => {
    setDesk((was) => ({ ...was, ...next }));
    setPlaying(false);
  };
  const price = (i: number, by: number) => change({ prices: desk.prices.map((was, at) => (at === i ? Math.min(PRICE.max, Math.max(PRICE.min, was + by)) : was)) });

  return (
    <figure ref={sheet} className="by-drawing">
      <div className="by-sheet by-office">
        <div className="by-office__desk">
          <p className="by-office__name">{t.desk}</p>
          <div className="by-office__window">
            <p>
              <strong>{t.tabs[tab].task}</strong>
            </p>
            {id === "ads" ? (
              <div className="by-office__ad">
                <div style={{ "--tone": grey(desk.tone) } as CSSProperties}>
                  <strong>{KIOSK_TEXT[pageLang].ad}</strong>
                </div>
                <label>
                  {t.tone}
                  <input type="range" min="0" max="80" value={desk.tone} onChange={(event) => change({ tone: Number(event.target.value) })} />
                </label>
                <p className="by-verdict" data-good={good || undefined} role="status">
                  <strong>{fill(good ? t.passes : t.fails, { ratio: ratio.toFixed(1).replace(".", pageLang === "pt" ? "," : ".") })}</strong>
                  {good ? null : t.kept}
                </p>
              </div>
            ) : (
              <ol className="by-office__list">
                {MENU.map((i) => {
                  const at = desk.menu.indexOf(i);
                  return (
                    <li key={i} style={{ "--at": at } as CSSProperties}>
                      <span className="by-office__thumb">
                        <Cross />
                      </span>
                      <span>{names[i].title}</span>
                      {id === "screen" ? (
                        <button type="button" disabled={at === 0} aria-label={fill(t.up, { product: names[i].title })} onClick={() => change({ menu: raise(desk.menu, at) })}>
                          <KioskIcon name="up" />
                        </button>
                      ) : (
                        <span className="by-office__price">
                          <button type="button" disabled={desk.prices[i] <= PRICE.min} aria-label={fill(t.cheaper, { product: names[i].title })} onClick={() => price(i, -PRICE.step)}>
                            <KioskIcon name="minus" />
                          </button>
                          <output>{money(desk.prices[i], pageLang)}</output>
                          <button type="button" disabled={desk.prices[i] >= PRICE.max} aria-label={fill(t.dearer, { product: names[i].title })} onClick={() => price(i, PRICE.step)}>
                            <KioskIcon name="plus" />
                          </button>
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>
        <span className="by-office__line" data-on={travelling || undefined} aria-hidden="true">
          <i />
        </span>
        <div className="by-office__machine" onPointerDown={() => setPlaying(false)} onKeyDown={() => setPlaying(false)}>
          <p className="by-office__name">{t.machine}</p>
          <Screen
            {...screen}
            onPref={toggle}
            menu={machine.menu}
            tone={grey(machine.tone)}
          />
          <p ref={caption} className="by-caption" hidden={!prefs.voice} aria-hidden="true" />
        </div>
      </div>
      <Stages
        items={t.tabs.map(({ title }) => title)}
        current={tab}
        onPick={(index) => {
          show(index);
          setPlaying(false);
        }}
        playing={playing}
        running={running}
        onPlay={() => {
          setPanel(null);
          setPlaying(!playing);
        }}
        text={play}
      />
      <figcaption className="type-nota text-secondary">{t.tabs[tab].detail}</figcaption>
    </figure>
  );
}
