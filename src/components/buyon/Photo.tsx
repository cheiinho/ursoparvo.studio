import type { CSSProperties } from "react";
import { lightOf } from "@/content/buyon/light";
import { PRODUCTS, type Config, type ProductId } from "@/content/buyon/machine";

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
      src={picture?.src ?? `/images/buyon/${PRODUCTS[id].image}.webp`}
      alt=""
      draggable={false}
    />
  );
}

/** For whatever takes the colour of a product. */
export const litBy = (config: Config, id: ProductId) =>
  ({ "--light": lightOf(config, id) }) as CSSProperties;

/** The same picture on its lit shelf. */
export function Lit({ config, id }: { config: Config; id: ProductId }) {
  return (
    <span className="by-lit" style={litBy(config, id)}>
      <Photo config={config} id={id} />
    </span>
  );
}
