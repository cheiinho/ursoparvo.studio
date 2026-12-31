import type { Shelf } from "@/content/kiosk/machine";
import { FRAME, placeholder } from "@/content/kiosk/placeholders";

/** Where a picture will be. Its colours come from the place it is in: see `--s-*` in the stylesheets. */
export default function Placeholder({ shelf, className = "" }: { shelf: Shelf; className?: string }) {
  const { box, cross } = placeholder(shelf);
  return (
    <svg className={`by-holder ${className}`} viewBox={`0 0 ${FRAME.width} ${FRAME.height}`} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path data-part="box" d={box} vectorEffect="non-scaling-stroke" />
      <path data-part="cross" d={cross} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
