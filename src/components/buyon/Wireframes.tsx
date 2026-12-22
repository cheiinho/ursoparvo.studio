import type { Format } from "@/content/buyon/machine";

/** Heights above the floor in centimetres. The panels are 32 inches standing and 27 inches lying. */
export const PANELS: Record<Format, { width: number; height: number; base: number }> = {
  portrait: { width: 39.8, height: 70.8, base: 80 },
  landscape: { width: 59.8, height: 33.6, base: 85 },
};
export const REACH = { high: 122, low: 38 };

type Kind = "picture" | "text" | "touch" | "main";
/** Kind, x, y, width and height in a 90 by 160 field, or 160 by 90 lying down. */
type Shape = readonly [Kind, number, number, number, number];
type Sketch = readonly Shape[];

const row = (kind: Kind, n: number, y: number, h: number, from = 6, to = 84, gap = 3): Shape[] => {
  const w = (to - from - gap * (n - 1)) / n;
  return Array.from({ length: n }, (_, i) => [kind, from + i * (w + gap), y, w, h] as const);
};
const TOOLS = row("touch", 4, 148, 9);
const TOOLS_WIDE = row("touch", 4, 79, 8, 5, 103);

const STEPS = ["start", "choose", "product", "pay", "collect"] as const;
export type WireStep = (typeof STEPS)[number];

const SKETCHES: Record<Format, Record<WireStep, Sketch>> = {
  portrait: {
    start: [["picture", 0, 0, 90, 92], ["text", 6, 99, 48, 5], ["main", 6, 109, 78, 12], ...row("touch", 4, 125, 17), ...TOOLS],
    choose: [["text", 6, 6, 40, 4], ["picture", 6, 15, 78, 24], ...row("touch", 4, 44, 38), ...row("touch", 3, 87, 20), ...row("touch", 4, 111, 17), ["main", 4, 133, 82, 11], ...TOOLS],
    product: [["touch", 6, 6, 9, 9], ["picture", 6, 20, 38, 44], ["text", 50, 28, 32, 5], ["text", 50, 37, 26, 3], ["text", 50, 50, 16, 5], ...row("touch", 2, 71, 12, 6, 84), ...row("touch", 3, 92, 26), ["main", 6, 126, 78, 12], ...TOOLS],
    pay: [["touch", 6, 6, 9, 9], ["text", 19, 8, 26, 5], ["text", 6, 22, 60, 5], ["text", 6, 34, 60, 5], ["text", 6, 46, 60, 5], ["text", 6, 84, 28, 7], ["main", 6, 97, 78, 17], ["text", 6, 119, 24, 3], ...row("touch", 4, 127, 13), ...TOOLS],
    collect: [["picture", 6, 14, 78, 36], ["text", 6, 55, 50, 6], ["text", 6, 65, 66, 3], ...row("picture", 3, 76, 34), ["touch", 6, 124, 37, 12], ["main", 47, 124, 37, 12], ...TOOLS],
  },
  landscape: {
    start: [["picture", 0, 0, 96, 76], ["text", 104, 9, 38, 5], ["main", 104, 20, 50, 13], ...row("touch", 2, 37, 15, 104, 154), ...row("touch", 2, 55, 15, 104, 154), ...row("touch", 4, 79, 8, 5, 155)],
    choose: [["text", 5, 5, 34, 4], ...row("touch", 4, 13, 8, 5, 103), ...row("touch", 4, 25, 30, 5, 103), ...row("touch", 3, 59, 15, 5, 103), ["text", 112, 7, 20, 4], ["text", 112, 18, 42, 4], ["text", 112, 28, 42, 4], ["main", 112, 75, 42, 11], ...TOOLS_WIDE],
    product: [["touch", 5, 5, 8, 8], ["picture", 5, 18, 32, 36], ["text", 43, 22, 34, 5], ["text", 43, 32, 44, 3], ["text", 43, 42, 14, 5], ["touch", 5, 60, 47, 12], ["main", 56, 60, 47, 12], ["text", 112, 7, 20, 4], ["main", 112, 75, 42, 11], ...TOOLS_WIDE],
    pay: [["touch", 5, 5, 8, 8], ["text", 17, 6, 22, 5], ["text", 5, 20, 80, 5], ["text", 5, 32, 80, 5], ["text", 5, 44, 80, 5], ["text", 112, 10, 30, 7], ["main", 112, 22, 42, 16], ["text", 112, 42, 16, 3], ...row("touch", 2, 48, 11, 112, 154), ...row("touch", 2, 62, 11, 112, 154), ...TOOLS_WIDE],
    collect: [["picture", 5, 10, 54, 34], ["text", 5, 50, 40, 6], ["text", 5, 60, 50, 3], ...row("picture", 3, 10, 34, 65, 154), ["touch", 65, 58, 43, 12], ["main", 111, 58, 43, 12], ...TOOLS_WIDE],
  },
};

function Frame({ sketch, format }: { sketch: Sketch; format: Format }) {
  const [w, h] = format === "portrait" ? [90, 160] : [160, 90];
  const panel = PANELS[format];
  const line = h * ((panel.base + panel.height - REACH.high) / panel.height);
  return (
    <svg className="by-wire" viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      {sketch.map(([kind, x, y, width, height], index) => (
        <g key={index} data-kind={kind}>
          <rect x={x} y={y} width={width} height={height} rx={kind === "text" ? 1 : 2} />
          {kind === "picture" ? (
            <path d={`M${x} ${y}l${width} ${height}M${x + width} ${y}l${-width} ${height}`} />
          ) : null}
        </g>
      ))}
      {line > 0 ? <path className="by-wire__reach" d={`M0 ${line}h${w}`} /> : null}
    </svg>
  );
}

/** The five moments of a purchase, drawn without colour or pictures. */
export default function Wireframes({
  steps,
  names,
  legend,
}: {
  steps: readonly { title: string; detail: string }[];
  names: Record<Format, string>;
  legend: Record<Kind | "reach", string>;
}) {
  return (
    <div className="by-wires">
      {(["portrait", "landscape"] as const).map((format) => (
        <div key={format} className="case-group">
          <h3 className="type-h4">{names[format]}</h3>
          <ol className={`by-wires__row by-wires__row--${format}`} tabIndex={0} aria-label={names[format]}>
            {STEPS.map((step, index) => (
              <li key={step}>
                <Frame sketch={SKETCHES[format][step]} format={format} />
                <p>
                  {index + 1}. {steps[index].title}
                </p>
                {format === "portrait" ? <p className="text-secondary">{steps[index].detail}</p> : null}
              </li>
            ))}
          </ol>
        </div>
      ))}
      <ul className="by-wires__legend">
        {(["picture", "text", "touch", "main", "reach"] as const).map((kind) => (
          <li key={kind} data-kind={kind}>
            <i />
            {legend[kind]}
          </li>
        ))}
      </ul>
    </div>
  );
}

const FLOOR = 176;

/** Both panels at their real height, with the two lines a seated person can reach between. */
export function Reach({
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
  const at = (cm: number) => FLOOR - cm;
  return (
    <figure className="by-reach">
      <svg viewBox="0 0 300 192" role="img" aria-label={alt}>
        <rect className="by-reach__zone" x="0" y={at(REACH.high)} width="300" height={REACH.high - REACH.low} />
        {(["portrait", "landscape"] as const).map((format, index) => {
          const { width, height, base } = PANELS[format];
          const middle = index === 0 ? 105 : 220;
          return (
            <g key={format}>
              <rect
                className="by-reach__body"
                x={middle - width / 2 - 5}
                y={at(base + height + 5)}
                width={width + 10}
                height={base + height + 5}
                rx="3"
              />
              <rect
                className="by-reach__screen"
                x={middle - width / 2}
                y={at(base + height)}
                width={width}
                height={height}
                rx="1"
              />
              <text x={middle} y={at(base + height + 10)} textAnchor="middle">
                {names[format]}
              </text>
            </g>
          );
        })}
        {([[REACH.high, high], [REACH.low, low]] as const).map(([cm, label]) => (
          <g key={cm}>
            <path d={`M0 ${at(cm)}h300`} />
            <text x="4" y={at(cm) - 3}>
              {label}
            </text>
          </g>
        ))}
        <path className="by-reach__floor" d={`M0 ${FLOOR}h300`} />
        <text x="4" y={FLOOR + 10}>
          {floor}
        </text>
      </svg>
    </figure>
  );
}
