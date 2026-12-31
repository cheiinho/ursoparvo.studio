import type { Format } from "@/content/kiosk/machine";

/** Heights above the floor in centimetres. The panels are 32 inches standing and 27 inches lying. */
const PANELS: Record<Format, { width: number; height: number; base: number }> = {
  portrait: { width: 39.8, height: 70.8, base: 80 },
  landscape: { width: 59.8, height: 33.6, base: 85 },
};
const REACH = { high: 122, low: 38 };

const FLOOR = 186;
const WIDTH = 380;
const y = (cm: number) => FLOOR - cm;

/** Seated, side on, with an arm stretched to the highest point it reaches. One unit is one centimetre. */
function Seated({ x }: { x: number }) {
  return (
    <g className="by-reach__person">
      <circle className="by-reach__wheel" cx={x} cy={y(30)} r="28" />
      <circle className="by-reach__wheel" cx={x + 47} cy={y(8)} r="6" />
      <path className="by-reach__chair" d={`M${x - 17} ${y(94)}L${x - 13} ${y(50)}H${x + 34}L${x + 46} ${y(14)}h12`} />
      <circle cx={x + 3} cy={y(123)} r="9.5" />
      <path className="by-reach__body" d={`M${x} ${y(102)}L${x - 2} ${y(60)}H${x + 34}L${x + 45} ${y(22)}h9`} />
      <path className="by-reach__arm" d={`M${x + 1} ${y(99)}L${x + 24} ${y(92)}L${x + 50} ${y(REACH.high - 3)}`} />
    </g>
  );
}

/** The screen in the fewest lines: what is seen at the top, what is touched below. */
function Panel({ x, y: top, width: w, height: h }: { x: number; y: number; width: number; height: number }) {
  const lying = w > h;
  const row = (at: number, parts: number, tall: number, across = w - 4) =>
    Array.from({ length: parts }, (_, i) => {
      const each = (across - (parts - 1) * 1.5) / parts;
      return <rect key={`${at}-${i}`} className="by-reach__touch" x={x + 2 + i * (each + 1.5)} y={top + at} width={each} height={tall} rx="0.6" />;
    });
  return (
    <g>
      <rect className="by-reach__panel" x={x} y={top} width={w} height={h} rx="0.8" />
      {lying ? (
        <>
          <rect className="by-reach__seen" x={x + w * 0.7} y={top} width={w * 0.3} height={h} />
          {row(3, 4, 4, w * 0.7 - 4)}
          {row(10, 3, 17, w * 0.7 - 4)}
          <rect className="by-reach__go" x={x + w * 0.7 + 2} y={top + h - 7} width={w * 0.3 - 4} height="5" rx="0.6" />
        </>
      ) : (
        <>
          <rect className="by-reach__seen" x={x} y={top} width={w} height={h * 0.4} />
          {row(h * 0.45, 2, 13)}
          {row(h * 0.68, 4, 4)}
          <rect className="by-reach__go" x={x + 2} y={top + h * 0.78} width={w - 4} height="6" rx="0.6" />
          {row(h * 0.91, 4, 3.5)}
        </>
      )}
    </g>
  );
}

/** Both pieces of equipment at their real height, and the two lines a seated person reaches between. */
export default function Reach({
  names,
  high,
  low,
  alt,
  floor,
}: {
  names: Record<Format, string>;
  high: string;
  low: string;
  alt: string;
  floor: string;
}) {
  const { portrait: tall, landscape: wide } = PANELS;
  const [tallX, wideX] = [142, 278];
  return (
    <figure className="by-reach">
      <svg viewBox={`0 0 ${WIDTH} 204`} role="img" aria-label={alt}>
        <rect className="by-reach__zone" x="0" y={y(REACH.high)} width={WIDTH} height={REACH.high - REACH.low} />

        {/* The vending machine: glass on the left, screen and hatch on the right */}
        <rect className="by-reach__machine" x={tallX - 40} y={y(172)} width="94" height="166" rx="4" />
        <path className="by-reach__feet" d={`M${tallX - 34} ${y(6)}v6M${tallX + 48} ${y(6)}v6`} />
        <rect className="by-reach__glass" x={tallX - 35} y={y(166)} width="38" height="128" rx="2" />
        {[140, 114, 88, 62].map((cm) => (
          <path key={cm} className="by-reach__shelf" d={`M${tallX - 35} ${y(cm)}h38`} />
        ))}
        {[140, 114, 88, 62].flatMap((cm) =>
          [0, 1, 2].map((i) => (
            <rect key={`${cm}-${i}`} className="by-reach__goods" x={tallX - 31 + i * 11.5} y={y(cm + 14)} width="7.5" height="13" rx="1.5" />
          )),
        )}
        <rect className="by-reach__glass" x={tallX - 35} y={y(32)} width="84" height="18" rx="2" />
        <Panel x={tallX + 8} y={y(tall.base + tall.height)} {...tall} />

        {/* The kiosk on a counter */}
        <path className="by-reach__counter" d={`M${wideX - 22} ${y(74)}h106v5h-106zM${wideX - 14} ${y(74)}h90V${y(0)}h-90z`} />
        <path className="by-reach__feet" d={`M${wideX + 31} ${y(86)}v7M${wideX + 16} ${y(79.5)}h30`} />
        <rect className="by-reach__machine" x={wideX - 2} y={y(wide.base + wide.height + 2)} width={wide.width + 4} height={wide.height + 4} rx="2" />
        <Panel x={wideX} y={y(wide.base + wide.height)} {...wide} />

        <Seated x={36} />

        {([[REACH.high, high], [REACH.low, low]] as const).map(([cm, label]) => (
          <g key={cm}>
            <path className="by-reach__line" d={`M0 ${y(cm)}h${WIDTH}`} />
            <text x={WIDTH - 2} y={y(cm) - 3} textAnchor="end">
              {label}
            </text>
          </g>
        ))}
        <path className="by-reach__floor" d={`M0 ${FLOOR}h${WIDTH}`} />
        <g className="by-reach__names">
          <text x="2" y={FLOOR + 13}>
            {floor}
          </text>
          <text x={tallX + 7} y={FLOOR + 13} textAnchor="middle">
            {names.portrait}
          </text>
          <text x={wideX + 30} y={FLOOR + 13} textAnchor="middle">
            {names.landscape}
          </text>
        </g>
      </svg>
    </figure>
  );
}
