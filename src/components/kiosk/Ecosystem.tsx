import Image from "next/image";
import type { KioskContent, ProductId } from "@/content/kiosk/types";
import type { Lang } from "@/lib/i18n";
import Icon from "@/components/case/Icon";

/** Where each product shows on the screen, as a share of its height. */
const MARK: Record<ProductId, string> = { screen: "2%", management: "28%", ads: "81%" };

/** The parts around the kiosk, read from the one thing a customer sees. */
export default function Ecosystem({ text: t, lang }: { text: KioskContent["ecosystem"]; lang: Lang }) {
  return (
    <>
      <div className="by-map case-wide">
        <figure>
          <div className="by-map__screen">
            <Image
              src={`/images/kiosk/kiosk-parts-${lang}.webp`}
              alt={t.map.alt}
              width={810}
              height={1440}
              sizes="22rem"
            />
            {t.products.map((product, index) => (
              <span key={product.id} className="by-map__mark" style={{ top: MARK[product.id] }} aria-hidden="true">
                {index + 1}
              </span>
            ))}
          </div>
          <figcaption className="type-nota text-secondary">{t.map.caption}</figcaption>
        </figure>
        <ol>
          {t.products.map((product, index) => (
            <li key={product.id}>
              <span className="by-map__mark" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3 className="type-h4">{product.title}</h3>
                <p>{product.detail}</p>
                <ul className="case-points">
                  {product.parts.map((part) => (
                    <li key={part}>{part}</li>
                  ))}
                </ul>
                <a href={`#${product.target}`}>
                  {product.link}
                  <Icon name="arrow" inline />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="case-group">
        <h3 className="type-h4">{t.momentsTitle}</h3>
        <p className="case-measure">{t.momentsNote}</p>
        <table className="by-norms by-moments">
          <thead>
            <tr>
              <th scope="col">{t.moment}</th>
              {t.products.map((product) => (
                <th key={product.id} scope="col">
                  {product.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.moments.map((moment) => (
              <tr key={moment.title}>
                <th scope="row">{moment.title}</th>
                {moment.does.map((does, index) => (
                  <td key={t.products[index].id} data-product={t.products[index].title}>
                    {does}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="case-group case-measure">
        <h3 className="type-h4">{t.kiosk.title}</h3>
        <p>{t.kiosk.detail}</p>
      </div>
    </>
  );
}
