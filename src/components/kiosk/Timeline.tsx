"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ASSUMED } from "@/content/estimates";
import { fill } from "@/content/kiosk/kiosk";
import Rich from "@/components/case/Rich";
import type { KioskContent } from "@/content/kiosk/types";
import KioskIcon, { type KioskIconName } from "./KioskIcon";
import Stages, { usePlaying, type PlayText } from "./Stages";
import { Cross } from "./Wire";

const { choose, pay, deliver } = ASSUMED.kiosk;
const SECONDS = { choose, pay, deliver } as const;
type Kind = keyof typeof SECONDS;
const SIGN: Record<Kind, KioskIconName | null> = { choose: null, pay: "contactless", deliver: "below" };
const COUNTS = [1, 2, 3, 4] as const;
/** One second of the purchase, in the drawing. */
const MS = 45;
const REST_MS = 5000;

const times = (n: number, kinds: Kind[]) => Array.from({ length: n }, () => kinds).flat();
const sum = (kinds: Kind[]) => kinds.reduce((total, kind) => total + SECONDS[kind], 0);

/** The same purchase paid one by one and paid once, both drawn to the scale of time. */
export default function Timeline({ text: t, play }: { text: KioskContent["problem"]["drawing"]; play: PlayText }) {
  const [count, setCount] = useState<number>(ASSUMED.kiosk.products);
  const [run, setRun] = useState(0);
  const { sheet, playing, running, setPlaying } = usePlaying();
  const lanes = [
    { ...t.before, kinds: times(count, ["choose", "pay", "deliver"]) },
    { ...t.after, kinds: [...times(count, ["choose"]), "pay" as const, ...times(count, ["deliver"])] },
  ];
  const longest = sum(lanes[0].kinds);
  const saved = longest - sum(lanes[1].kinds);
  // When both lanes have been read, they are drawn again
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setRun((n) => n + 1), longest * MS + REST_MS);
    return () => clearTimeout(timer);
  }, [running, longest, run]);

  const clock = (seconds: number) => (seconds < 60 ? `${seconds} s` : `${Math.floor(seconds / 60)} min${seconds % 60 ? ` ${seconds % 60} s` : ""}`);
  const share = (seconds: number) => `${(seconds / longest) * 100}%`;

  return (
    <figure ref={sheet} className="by-drawing">
      <div className="by-sheet by-time" data-still={!playing || undefined} data-wait={(playing && !running) || undefined} style={{ "--ms": `${MS}ms`, "--all": longest } as CSSProperties}>
        {lanes.map((lane, index) => {
          let at = 0;
          const total = sum(lane.kinds);
          return (
            <div key={lane.title} className="by-time__lane">
              <p>
                <strong>{lane.title}</strong>
                {fill(lane.detail, { n: index ? 1 : count })}
              </p>
              <ol key={`${count}-${run}-${playing}`} aria-label={`${lane.title}: ${clock(total)}`}>
                {lane.kinds.map((kind, i) => {
                  const start = at;
                  at += SECONDS[kind];
                  return (
                    <li key={i} data-kind={kind} style={{ width: share(SECONDS[kind]), "--at": start, "--for": SECONDS[kind] } as CSSProperties}>
                      <span>
                        {kind === "choose" ? <Cross /> : null}
                        {SIGN[kind] ? <KioskIcon name={SIGN[kind]} /> : null}
                      </span>
                    </li>
                  );
                })}
              </ol>
              <div key={`size-${count}-${run}-${playing}`} className="by-time__sizes" style={{ "--at": total } as CSSProperties}>
                <span className="by-size" style={{ width: share(total) }}>
                  <b>{clock(total)}</b>
                </span>
                {index && saved > 0 ? (
                  <span className="by-size by-size--less" style={{ width: share(saved) }}>
                    <b>{fill(t.saved, { time: clock(saved) })}</b>
                  </span>
                ) : null}
              </div>
            </div>
          );
        })}
        <ul className="by-time__key">
          {(["choose", "pay", "deliver"] as const).map((kind) => (
            <li key={kind} data-kind={kind}>
              <span>
                {kind === "choose" ? <Cross /> : null}
                {SIGN[kind] ? <KioskIcon name={SIGN[kind]} /> : null}
              </span>
              {t.key[kind]}, {clock(SECONDS[kind])}
            </li>
          ))}
        </ul>
      </div>
      <Stages
        items={COUNTS.map((n) => (n === 1 ? t.one : fill(t.many, { n })))}
        current={COUNTS.findIndex((n) => n === count)}
        onPick={(index) => setCount(COUNTS[index])}
        playing={playing}
        onPlay={() => {
          setPlaying(!playing);
          setRun(run + 1);
        }}
        text={play}
      />
      <figcaption className="type-nota text-secondary">
        <Rich text={t.note} />
      </figcaption>
    </figure>
  );
}
