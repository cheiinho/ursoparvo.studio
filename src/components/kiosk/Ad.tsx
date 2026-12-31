import { AD_COLOURS, type Campaign, type Spot } from "@/content/kiosk/campaigns";
import type { KioskText } from "@/content/kiosk/kiosk";
import { PRODUCTS } from "@/content/kiosk/machine";
import KioskIcon from "./KioskIcon";

/** A campaign, or a plain mark when there is none. Text never sits over a photograph. */
export default function Ad({
  campaign: c,
  t,
  spot,
}: {
  campaign: Campaign | null;
  t: KioskText;
  spot: Spot;
}) {
  if (!c) {
    return (
      <div className="by-ad by-ad--none">
        <KioskIcon name="basket" />
      </div>
    );
  }
  const { paper, ink } = AD_COLOURS[c.colour];
  return (
    <div
      className={`by-ad by-ad--${spot}`}
      style={{ background: paper, color: ink }}
      data-motion={c.motion}
      data-cover={PRODUCTS[c.pictures[0]].cover || undefined}
    >
      <div className="by-ad__text" data-read>
        <p className="by-ad__label">{t.ad}</p>
        <p className="by-ad__line">{c.headline.trim() || t.campaigns[c.id]}</p>
      </div>
      <div className="by-ad__pictures" aria-hidden="true">
        {c.pictures.map((id) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={id} src={`/images/kiosk/${PRODUCTS[id].image}.webp`} alt="" loading="lazy" decoding="async" />
        ))}
      </div>
    </div>
  );
}
