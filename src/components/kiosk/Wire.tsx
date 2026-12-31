import type { CSSProperties } from "react";
import KioskIcon, { type KioskIconName } from "./KioskIcon";
import type { Block, Box, Scheme } from "./scheme";

/** What the main button says at each moment, without words. A machine drops, a restaurant calls. */
const SIGNS: Record<Scheme["id"], readonly KioskIconName[]> = {
  machine: ["next", "basket", "next", "contactless", "below"],
  counter: ["next", "basket", "next", "contactless", "check"],
  handover: ["pin", "basket", "contactless", "check"],
};

/** Where a block is now. One that is not shown waits in the last place it had. */
function placeOf({ at }: Block, step: number): { box: Box; shown: boolean } {
  const now = at[step];
  if (now) return { box: now, shown: true };
  const last = at.slice(0, step).findLast((box) => box !== null) ?? at.find((box) => box !== null);
  return { box: last ?? [0, 0, 0, 0], shown: false };
}

/** The two diagonals that stand for a picture. */
export function Cross() {
  return (
    <svg className="by-cross" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0 100 100M100 0 0 100" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Blocks and nothing else. The same ones move from moment to moment, and all of them can be touched. */
export default function Wire({
  scheme,
  step,
  chosen,
  playing,
  onNext,
  onChoose,
}: {
  scheme: Scheme;
  step: number;
  chosen: number;
  playing: boolean;
  onNext: () => void;
  onChoose: (index: number) => void;
}) {
  const [width, height] = scheme.size;
  const pick = chosen % scheme.products;
  const style = ([x, y, w, h]: Box) =>
    ({
      left: `${(x / width) * 100}%`,
      top: `${(y / height) * 100}%`,
      width: `${(w / width) * 100}%`,
      height: `${(h / height) * 100}%`,
    }) as CSSProperties;
  const [x, y, w, h] = scheme.touch(pick)[step];

  return (
    // A shortcut for a finger. The buttons below the scheme do the same for everyone else
    <div className={`by-wire by-wire--${scheme.id}`} style={{ aspectRatio: `${width} / ${height}` }}>
      {scheme.blocks(pick).map((block) => {
        const { box, shown } = placeOf(block, step);
        const press = block.product !== undefined ? () => onChoose(block.product ?? 0) : block.kind === "main" ? onNext : undefined;
        return (
          <span
            key={block.id}
            className="by-wire__block"
            data-kind={block.kind}
            data-hidden={!shown || undefined}
            data-falls={block.falls || undefined}
            data-press={(shown && press !== undefined) || undefined}
            style={style(box)}
            onClick={shown ? press : undefined}
          >
            {block.kind === "picture" ? <Cross /> : null}
            {block.kind === "main" ? <KioskIcon key={step} name={SIGNS[scheme.id][step]} /> : null}
          </span>
        );
      })}
      {playing ? (
        <span className="by-wire__touch" style={style([x + w / 2, y + h / 2, 0, 0])}>
          <i key={step} />
        </span>
      ) : null}
    </div>
  );
}
