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
