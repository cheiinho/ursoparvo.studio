import type { CSSProperties } from "react";
import { AD_COLOURS, type Campaign, type Spot } from "@/content/kiosk/campaigns";
import type { KioskText } from "@/content/kiosk/kiosk";
import { PRODUCTS } from "@/content/kiosk/machine";
import KioskIcon from "./KioskIcon";
import Placeholder from "./Placeholder";

/** A campaign, or a plain mark when there is none. Text never sits over a picture. */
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
      style={{ "--paper": paper, "--ink": ink } as CSSProperties}
      data-motion={c.motion}
    >
      <div className="by-ad__text" data-read>
        <p className="by-ad__label">{t.ad}</p>
        <p className="by-ad__line">{c.headline.trim() || t.campaigns[c.id]}</p>
      </div>
      <div className="by-ad__pictures" aria-hidden="true">
        {c.pictures.map((id) => (
          <Placeholder key={id} shelf={PRODUCTS[id].category} />
        ))}
      </div>
    </div>
  );
}
