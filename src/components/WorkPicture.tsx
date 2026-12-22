import Image from "next/image";
import { dataset } from "@/content/intraday/dataset";
import { currentOf } from "@/content/intraday/derive";
import type { Lang } from "@/lib/i18n";

const THIRD = "(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 92vw";

/** One picture per case, taken from the case itself. Decorative: the name is beside it. */
export default function WorkPicture({ slug, lang }: { slug: string; lang: Lang }) {
  switch (slug) {
    case "global-gallery":
      return <GalleryPicture />;
    case "carpool":
      return <Image src="/images/photos/parking.webp" alt="" fill sizes={THIRD} />;
    case "intraday-reforecasting":
      return <ForecastPicture />;
    case "kiosk":
      return (
        <div className="work-kiosk">
          <Image
            src={`/images/kiosk/kiosk-restaurant-${lang}.webp`}
            alt=""
            width={1600}
            height={900}
            sizes={THIRD}
          />
        </div>
      );
    default:
      return null;
  }
}

/** The three-tile composition of the case: one large 3:2 and two small ones. */
function GalleryPicture() {
  const tiles = [
    { name: "film", sizes: "(min-width: 768px) 62vw, 62vw" },
    { name: "wheel", sizes: "31vw" },
    { name: "rear", sizes: "31vw" },
  ];
  return (
    <div className="work-gallery">
      {tiles.map(({ name, sizes }) => (
        <div key={name}>
          <Image src={`/images/gallery/car/${name}.webp`} alt="" fill sizes={sizes} />
        </div>
      ))}
    </div>
  );
}

const WIDTH = 600;
const HEIGHT = 400;
const TOP = 90;
const FLOOR = 340;

/** The morning plan, the day pulling away and the new forecast, from the case data. */
function ForecastPicture() {
  const { quarters, affected } = dataset;
  const values = quarters.flatMap((q) => [q.previous, currentOf(q), q.actual ?? 0]);
  const max = Math.max(...values);
  const x = (index: number) => (index / (quarters.length - 1)) * WIDTH;
  const y = (value: number) => FLOOR - (value / max) * (FLOOR - TOP);
  const path = (read: (q: (typeof quarters)[number]) => number | null) =>
    quarters
      .flatMap((q, index) => {
        const value = read(q);
        return value === null ? [] : [`${x(index).toFixed(1)},${y(value).toFixed(1)}`];
      })
      .join(" ");
  const at = (time: string) => x(quarters.findIndex((q) => q.time === time));
  const current = path(currentOf);

  return (
    <svg
      className="work-forecast"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        className="work-forecast__band"
        x={at(affected.start)}
        width={at(affected.end) - at(affected.start)}
        height={HEIGHT}
      />
      <polygon className="work-forecast__area" points={`0,${HEIGHT} ${current} ${WIDTH},${HEIGHT}`} />
      <polyline className="work-forecast__previous" points={path((q) => q.previous)} />
      <polyline className="work-forecast__current" points={current} />
      <polyline className="work-forecast__actual" points={path((q) => q.actual)} />
    </svg>
  );
}
