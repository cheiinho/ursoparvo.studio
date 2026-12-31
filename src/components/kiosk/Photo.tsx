import type { CSSProperties } from "react";
import { lightOf } from "@/content/kiosk/light";
import { PRODUCTS, type Config, type ProductId } from "@/content/kiosk/machine";

/** The picture the operator chose, or the one the product came with. */
export default function Photo({
  config,
  id,
  className = "by-photo",
}: {
  config: Config;
  id: ProductId;
  className?: string;
}) {
  const { picture } = config.products[id];
  const cover = picture ? !picture.clear : PRODUCTS[id].cover;
  return (
    // Small local files at a fixed place: the optimiser has nothing to add
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      data-cover={cover || undefined}
      src={picture?.src ?? `/images/kiosk/${PRODUCTS[id].image}.webp`}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}

/** For whatever takes the colour of a product. */
export const litBy = (config: Config, id: ProductId) =>
  ({ "--light": lightOf(config, id) }) as CSSProperties;

/** The same picture in its place. Behind the glass, up to two more stand behind it: that is the stock. */
export function Lit({ config, id, left = 1 }: { config: Config; id: ProductId; left?: number }) {
  return (
    <span className="by-lit" style={litBy(config, id)}>
      {Array.from({ length: Math.min(3, left) - 1 }, (_, i) => (
        <Photo key={i} config={config} id={id} className={`by-photo by-photo--behind-${i + 1}`} />
      )).reverse()}
      <Photo config={config} id={id} />
    </span>
  );
}

/** The edge of a shelf, with the code the machine gives to that place. */
export function Ledge({ id }: { id: ProductId }) {
  const { slot } = PRODUCTS[id];
  return (
    <span className="by-ledge" aria-hidden="true">
      {slot ? <b>{slot}</b> : null}
    </span>
  );
}
