import type { CSSProperties } from "react";
import { lightOf } from "@/content/kiosk/light";
import { PRODUCTS, type Config, type ProductId } from "@/content/kiosk/machine";
import Sketch from "./Sketch";

/** The picture the operator chose, or the drawing the product came with. */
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
  if (!picture) return <Sketch id={PRODUCTS[id].sketch} className={className} />;
  return (
    // Read from the visitor's own file: the optimiser has nothing to add
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} data-cover={!picture.clear || undefined} src={picture.src} alt="" draggable={false} />
  );
}

/** Only a picture of the operator brings its own colour. The drawings have none. */
export const litBy = (config: Config, id: ProductId) =>
  (config.products[id].picture ? { "--light": lightOf(config, id) } : {}) as CSSProperties;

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
