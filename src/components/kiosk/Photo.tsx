import type { CSSProperties } from "react";
import { lightOf } from "@/content/kiosk/light";
import { PRODUCTS, shelfOf, type Config, type ProductId } from "@/content/kiosk/machine";
import Placeholder from "./Placeholder";

/** The picture the operator chose, or the place where it will be. */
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
  if (!picture) return <Placeholder shelf={shelfOf(config, id)} className={className} />;
  return (
    // Read from the visitor's own file: the optimiser has nothing to add
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} data-cover={!picture.clear || undefined} src={picture.src} alt="" loading="lazy" decoding="async" draggable={false} />
  );
}

/** Only a picture of the operator brings its own colour. A placeholder has none. */
export const litBy = (config: Config, id: ProductId) =>
  (config.products[id].picture ? { "--light": lightOf(config, id) } : {}) as CSSProperties;

/** The same picture in its place. */
export function Lit({ config, id }: { config: Config; id: ProductId }) {
  return (
    <span className="by-lit" style={litBy(config, id)}>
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
