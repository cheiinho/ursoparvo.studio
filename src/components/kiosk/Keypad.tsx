"use client";

import KioskIcon, { type KioskIconName } from "./KioskIcon";
import { useStore } from "./store";

const KEYS = ["back", "previous", "ok", "next"] as const;
export type Key = (typeof KEYS)[number];

const ICONS: Record<Key, KioskIconName | null> = {
  back: "undo",
  previous: "back",
  ok: null,
  next: "next",
};

/** Physical keys under the screen. With the voice they are enough to buy without seeing or touching it. */
export default function Keypad({ onKey }: { onKey: (key: Key) => void }) {
  const { machine: m, dispatch, t } = useStore();
  const { voice } = m.prefs;
  return (
    <div className="by-keys" role="group" aria-label={t.keys.label}>
      <button
        type="button"
        className="by-jack"
        aria-pressed={voice}
        onClick={() => dispatch({ type: "prefs", prefs: { voice: !voice } })}
      >
        <KioskIcon name="headphones" />
        <span>{voice ? t.keys.unplug : t.keys.plug}</span>
      </button>
      {KEYS.map((key) => {
        const icon = ICONS[key];
        return (
          <button
            key={key}
            type="button"
            className={`by-hardkey by-hardkey--${key}`}
            aria-label={t.keys[key]}
            title={t.keys[key]}
            onClick={() => onKey(key)}
          >
            {icon ? <KioskIcon name={icon} /> : "OK"}
          </button>
        );
      })}
    </div>
  );
}
