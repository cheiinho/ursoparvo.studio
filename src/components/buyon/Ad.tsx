import type { CSSProperties } from "react";
import { AD_COLOURS, type Campaign, type Spot } from "@/content/buyon/campaigns";
import type { KioskText } from "@/content/buyon/kiosk";
import { lightOf } from "@/content/buyon/light";
import { INITIAL_CONFIG, PRODUCTS } from "@/content/buyon/machine";

/** A campaign, or the brand when there is none. Text never sits over a photograph. */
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
      <div className="by-ad by-ad--brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/buyon/logo.webp" alt="Buyon" />
      </div>
    );
  }
  const { paper, ink } = AD_COLOURS[c.colour];
  return (
    <div
      className={`by-ad by-ad--${spot}`}
      style={{ "--paper": paper, "--light": lightOf(INITIAL_CONFIG, c.pictures[0]), color: ink } as CSSProperties}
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
          <img key={id} src={`/images/buyon/${PRODUCTS[id].image}.webp`} alt="" />
        ))}
      </div>
    </div>
  );
}
