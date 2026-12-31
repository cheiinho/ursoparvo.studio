import type { Shelf } from "./machine";

/** One frame for all of them, standing on its lower edge. */
export const FRAME = { width: 120, height: 140 };

/** The room each kind of product takes. No product is drawn: every operator brings its own. */
const SIZES: Record<Shelf, readonly [width: number, height: number]> = {
  drinks: [50, 118],
  snacks: [78, 104],
  coffee: [52, 56],
  meals: [112, 82],
  sides: [72, 92],
  desserts: [96, 70],
};

const CORNER = 7;

/** A box with its diagonals, the sign every wireframe uses for a picture still to come. */
export function placeholder(shelf: Shelf): { box: string; cross: string } {
  const [w, h] = SIZES[shelf];
  const left = (FRAME.width - w) / 2;
  const right = left + w;
  const base = FRAME.height - 3;
  const top = base - h;
  const r = CORNER;
  const cut = 2;
  return {
    box: `M${left + r} ${top}H${right - r}A${r} ${r} 0 0 1 ${right} ${top + r}V${base - r}A${r} ${r} 0 0 1 ${right - r} ${base}H${left + r}A${r} ${r} 0 0 1 ${left} ${base - r}V${top + r}A${r} ${r} 0 0 1 ${left + r} ${top}Z`,
    cross: `M${left + cut} ${top + cut}L${right - cut} ${base - cut}M${right - cut} ${top + cut}L${left + cut} ${base - cut}`,
  };
}
