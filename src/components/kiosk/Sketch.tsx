import { SKETCH_FRAME, SKETCHES, type SketchId } from "@/content/kiosk/sketches";

/** A product in lines. Its fills come from the place it is in: see `--s-*` in the stylesheets. */
export default function Sketch({ id, className = "" }: { id: SketchId; className?: string }) {
  return (
    <svg className={`by-sketch ${className}`} viewBox={SKETCH_FRAME} preserveAspectRatio="xMidYMax meet" data-sketch={id} aria-hidden="true">
      {SKETCHES[id].map(([fill, d], index) => (
        <path key={index} data-fill={fill} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
