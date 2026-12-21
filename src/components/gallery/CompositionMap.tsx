import { COLUMNS, gridHeight, heightOf, SIXTHS, type Slot } from "@/content/gallery/layout";

const INSET = 0.16;

/** Line drawing of a composition, to scale. Decorative. */
export default function CompositionMap({ slots }: { slots: readonly Slot[] }) {
  return (
    <svg
      className="gg-map"
      viewBox={`0 0 ${COLUMNS * SIXTHS} ${gridHeight(slots)}`}
      aria-hidden="true"
    >
      {slots.map(({ format, column, top, span }) => (
        <rect
          key={`${column}-${top}`}
          x={column * SIXTHS + INSET}
          y={top + INSET}
          width={span * SIXTHS - INSET * 2}
          height={heightOf(format, span) - INSET * 2}
          className={`gg-shape gg-shape--${format.replace(":", "x")}`}
        />
      ))}
    </svg>
  );
}
