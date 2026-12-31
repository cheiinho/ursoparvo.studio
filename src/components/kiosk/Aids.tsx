"use client";

import { useEffect } from "react";
import type { KioskContent } from "@/content/kiosk/types";
import { NO_PREFS, PREF_IDS } from "@/content/kiosk/prefs";
import { PRICES } from "@/content/kiosk/sale";
import type { Lang } from "@/lib/i18n";
import Screen from "./Screen";
import { usePlaying, type PlayText } from "./Stages";
import { useMachine } from "./useMachine";

const STEP_MS = 3000;
const FROM = { view: "choose", basket: [1, 0, 0, 0] } as const;

/** The seven aids beside a screen that answers to them. One at a time while it plays, any mix after that. */
export default function Aids({ text: t, play, lang }: { text: KioskContent["access"]["drawing"]; play: PlayText; lang: Lang }) {
  const { sheet, playing, running, watched, setPlaying } = usePlaying();
  const { prefs, setPrefs, toggle, setPanel, caption, screen } = useMachine({ prices: PRICES, lang, from: FROM, watched });

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () =>
        setPrefs((all) => {
          const now = PREF_IDS.findIndex((id) => all[id]);
          // Sound only when someone asks for it
          const next = PREF_IDS[now + 1];
          return next && next !== "voice" ? { ...NO_PREFS, [next]: true } : NO_PREFS;
        }),
      STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [running, prefs, setPrefs]);

  const stop = () => setPlaying(false);

  return (
    <figure ref={sheet} className="by-drawing">
      <div className="by-sheet by-aids">
        <div className="by-aids__screen" onPointerDown={stop} onKeyDown={stop}>
          <Screen {...screen} onPref={toggle} />
        </div>
        <ul className="by-aids__list">
          {PREF_IDS.map((id) => (
            <li key={id}>
              <button type="button" role="switch" aria-checked={prefs[id]} onClick={() => {
                  toggle(id);
                  stop();
                }}>
                <i />
                <span>
                  <strong>{t.aids[id].title}</strong>
                  {t.aids[id].detail}
                </span>
              </button>
            </li>
          ))}
          <li>
            <button type="button" className="by-stages__play" onClick={() => {
                setPanel(null);
                setPrefs(NO_PREFS);
                setPlaying(!playing);
              }}>
              <svg viewBox="0 0 24 24" className="by-icon" aria-hidden="true">
                <path d={playing ? "M8.5 5v14M15.5 5v14" : "M7 4.5 19 12 7 19.5Z"} />
              </svg>
              {playing ? play.pause : play.play}
            </button>
          </li>
        </ul>
        <p ref={caption} className="by-caption" hidden={!prefs.voice} aria-hidden="true" />
      </div>
      <figcaption className="type-nota text-secondary">{t.note}</figcaption>
    </figure>
  );
}
