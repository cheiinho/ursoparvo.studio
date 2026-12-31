"use client";

import { useEffect, useRef, useState } from "react";
import type { KioskContent } from "@/content/kiosk/types";
import { HEIGHT, middleOf, PANEL, placesOf, REACH, WIDTH, type Box } from "@/content/kiosk/plan";
import { fill } from "@/content/kiosk/kiosk";
import type { Lang } from "@/lib/i18n";
import { MENU } from "./Screen";
import Stages, { Choice, usePlaying, type PlayText } from "./Stages";
import { useReducedMotion } from "@/components/gallery/preferences";

/** One unit is one centimetre. */
const SHEET = { left: -12, width: 300, height: 206, floor: 188 };
const CABINET = { x: 148, width: 100, height: 172 };
const GLASS = { x: 154, width: 40 };
const SCREEN_X = 201;
const TARGETS = ["pic-0", "act-0", "main", "tool-0"] as const;
const STEP_MS = 2600;
const y = (cm: number) => SHEET.floor - cm;

type Pose = "seated" | "standing";
const BODY: Record<Pose, { head: [number, number]; shoulder: [number, number]; limbs: string; reach: number }> = {
  seated: { head: [45, 123], shoulder: [43, 100], limbs: `M43 ${y(99)}L41 ${y(58)}H77L87 ${y(22)}H97`, reach: REACH },
  standing: { head: [80, 158], shoulder: [78, 136], limbs: `M78 ${y(135)}L78 ${y(88)}L74 ${y(46)}L72 ${y(5)}H82M78 ${y(88)}L84 ${y(46)}L86 ${y(5)}H96`, reach: 200 },
};
const ARM = [30, 32] as const;
/** Where the hand ends, a little before the cabinet. */
const HAND_X: Record<Pose, number> = { seated: 97, standing: 132 };

/** The elbow of an arm that goes from the shoulder to the hand, bent downwards. */
function elbow([sx, sy]: readonly [number, number], [hx, hy]: readonly [number, number]): [number, number] {
  const [a, b] = ARM;
  const d = Math.min(Math.hypot(hx - sx, hy - sy), a + b - 0.1);
  const along = (a * a - b * b + d * d) / (2 * d);
  const off = Math.sqrt(Math.max(0, a * a - along * along));
  const [ux, uy] = [(hx - sx) / d, (hy - sy) / d];
  return [sx + ux * along + uy * off, sy + uy * along - ux * off];
}

/** Follows a number instead of jumping to it. */
function useGlide(to: number): number {
  const [value, setValue] = useState(to);
  const from = useRef(to);
  const still = useReducedMotion();
  useEffect(() => {
    const start = from.current;
    if (still || start === to) {
      from.current = to;
      return;
    }
    let frame = 0;
    const began = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - began) / 620);
      from.current = start + (to - start) * (1 - (1 - t) ** 3);
      setValue(from.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to, still]);
  return still ? to : value;
}

const kindOf = (id: string) => (id === "main" ? "main" : /^(name|title)/.test(id) ? "text" : /^(pic|ad)/.test(id) ? "picture" : "button");

/** A person and the machine at their real size, and how high each button is. */
export default function Elevation({ text: t, play, lang }: { text: KioskContent["process"]["drawing"]; play: PlayText; lang: Lang }) {
  const [{ target, low, pose }, setAt] = useState<{ target: number; low: boolean; pose: Pose }>({ target: 0, low: false, pose: "seated" });
  const { sheet, playing, running, setPlaying } = usePlaying();

  // First every button as it is, then the same with the screen lowered
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => setAt((at) => (at.target + 1 < TARGETS.length ? { ...at, target: at.target + 1 } : { ...at, target: 0, low: !at.low })),
      STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [running, target, low, pose]);

  const set = (next: Partial<{ target: number; low: boolean; pose: Pose }>) => {
    setAt((at) => ({ ...at, ...next }));
    setPlaying(false);
  };

  const places = placesOf({ view: "choose", chosen: 0, rows: [], order: MENU }, { low, simple: false, left: false });
  const scale = PANEL.width / WIDTH;
  const onSheet = ([bx, by, bw, bh]: Box) => ({
    x: SCREEN_X + bx * scale,
    y: y(PANEL.base + PANEL.height) + (by * PANEL.height) / HEIGHT,
    width: bw * scale,
    height: (bh * PANEL.height) / HEIGHT,
  });
  const box = places[TARGETS[target]].box;
  const height = middleOf(box);
  const { head, shoulder, limbs, reach } = BODY[pose];
  const glide = useGlide(height);
  const hand: [number, number] = [HAND_X[pose], Math.min(glide, reach)];
  const [ex, ey] = elbow(shoulder, hand);
  const aim = onSheet(box);
  const aimX = aim.x + aim.width / 2;
  const reached = height <= reach;
  const missing = Math.round(height - reach);
  const metres = (cm: number) => `${(cm / 100).toFixed(2).replace(".", lang === "pt" ? "," : ".")} m`;

  return (
    <figure ref={sheet} className="by-drawing">
      <div className="by-options">
        <Choice label={t.person} options={[["seated", t.seated], ["standing", t.standing]]} value={pose} onChange={(next) => set({ pose: next })} />
        <Choice label={t.screen} options={[["high", t.normal], ["low", t.lowered]]} value={low ? "low" : "high"} onChange={(next) => set({ low: next === "low" })} />
      </div>
      <div className="by-sheet">
        <svg className="by-elevation" viewBox={`${SHEET.left} 0 ${SHEET.width - SHEET.left} ${SHEET.height}`} role="img" aria-label={t.alt}>
          {/* Out of reach, above the line */}
          <rect className="by-elevation__reach" x={SHEET.left} y={y(REACH)} width={SHEET.width - SHEET.left} height={REACH - 38} />

          <rect className="by-elevation__cut" x={CABINET.x} y={y(CABINET.height + 4)} width={CABINET.width} height={CABINET.height} rx="3" />
          <path className="by-elevation__cut" d={`M${CABINET.x + 8} ${y(4)}v4M${CABINET.x + CABINET.width - 8} ${y(4)}v4`} />
          <rect className="by-elevation__thin" x={GLASS.x} y={y(PANEL.base + PANEL.height + 18)} width={GLASS.width} height="126" rx="1" />
          {MENU.flatMap((row) => [
            <path key={`shelf-${row}`} className="by-elevation__thin" d={`M${GLASS.x + 4} ${y(139 - row * 30)}h${GLASS.width - 8}`} />,
            ...[0, 1].map((column) => {
              const [gx, gy] = [GLASS.x + 5 + column * 16, y(162 - row * 30)];
              return (
                <g key={`${row}-${column}`}>
                  <rect className="by-elevation__fill" x={gx} y={gy} width="14" height="22" rx="0.8" />
                  <path className="by-elevation__mark" d={`M${gx} ${gy}l14 22M${gx + 14} ${gy}l-14 22`} />
                </g>
              );
            }),
          ])}
          <rect className="by-elevation__hatch" x={GLASS.x} y={y(34)} width={CABINET.width - 12} height="20" rx="1" />
          <rect className="by-elevation__screen" {...onSheet([0, 0, WIDTH, HEIGHT])} rx="1" />
          {Object.entries(places)
            .filter(([id, { shown }]) => shown && id !== "ad")
            .map(([id, { box: at }]) => (
              <rect
                key={id}
                className="by-elevation__block"
                data-kind={kindOf(id)}
                data-aim={id === TARGETS[target] || undefined}
                {...onSheet(kindOf(id) === "text" ? [at[0], at[1] + at[3] * 0.25, at[2] * 0.7, at[3] * 0.5] : at)}
                rx="0.8"
              />
            ))}

          {/* The person */}
          <g className="by-elevation__person" key={pose}>
            {pose === "seated" ? (
              <g className="by-elevation__chair">
                <circle cx="41" cy={y(29)} r="28.4" />
                <circle cx="88" cy={y(7)} r="6.4" />
                <path d={`M22 ${y(92)}h5L31 ${y(48)}h42L84 ${y(14)}h14`} />
              </g>
            ) : null}
            <circle cx={head[0]} cy={y(head[1])} r="9" />
            <path d={limbs} />
          </g>
          <path className="by-elevation__arm" d={`M${shoulder[0]} ${y(shoulder[1])}L${ex} ${y(ey)}L${hand[0]} ${y(hand[1])}`} />

          {/* Sizes */}
          <path className="by-elevation__limit" d={`M${SHEET.left} ${y(REACH)}H${SHEET.width}`} />
          <text x={SHEET.left + 4} y={y(REACH) - 4}>
            {metres(REACH)}
          </text>
          <path className="by-elevation__level" data-reached={reached || undefined} d={`M${hand[0] + 5} ${y(glide)}H${SHEET.width - 36}`} />
          {!reached ? <path className="by-elevation__gap" d={`M${hand[0] + 5} ${y(reach)}V${y(glide)}`} /> : null}
          <circle className="by-elevation__aim" cx={aimX} cy={y(glide)} r="3.4" />
          <path className="by-elevation__size" d={`M${SHEET.width - 36} ${y(0)}V${y(glide)}m-3 0h6m-6 ${glide}h6`} />
          <text x={SHEET.width - 31} y={y(glide / 2) + 3}>
            {metres(Math.round(glide))}
          </text>
          <path className="by-elevation__floor" d={`M${SHEET.left} ${SHEET.floor}H${SHEET.width}`} />
        </svg>
        <p className="by-verdict" data-good={reached || undefined} role="status">
          <strong>{reached ? t.reached : fill(t.missed, { n: missing })}</strong>
        </p>
      </div>
      <Stages
        items={t.targets.map(({ title }) => title)}
        current={target}
        onPick={(index) => set({ target: index })}
        playing={playing}
        running={running}
        onPlay={() => setPlaying(!playing)}
        text={play}
        ms={STEP_MS}
      />
      <figcaption className="type-nota text-secondary">{t.targets[target].detail}</figcaption>
    </figure>
  );
}
