"use client";

import { useState } from "react";
import { fill } from "@/components/case/fill";
import {
  AD_COLOURS,
  CHECKS,
  checkCampaign,
  contrast,
  DAYPARTS,
  MAX_HEADLINE,
  MOTIONS,
  passes,
  SPOTS,
  type AdColour,
  type Campaign,
  type CampaignId,
} from "@/content/kiosk/campaigns";
import { KIOSK_TEXT } from "@/content/kiosk/kiosk";
import { VENUES } from "@/content/kiosk/machine";
import Ad from "./Ad";
import { Choice, PublishBar, Several, Toggle } from "./Controls";
import KioskIcon from "./KioskIcon";
import { useStore } from "./store";

const COLOURS = Object.keys(AD_COLOURS) as AdColour[];

/** Campaigns for every machine. One that cannot be read never leaves here. */
export default function AdManager() {
  const { machine: m, dispatch, t: page, lang, draft, edit } = useStore();
  const t = page.ads;
  const kiosk = KIOSK_TEXT[lang];
  const [selected, setSelected] = useState<CampaignId>("pair");
  const current = draft.campaigns.find((c) => c.id === selected) ?? draft.campaigns[0];
  const checks = checkCampaign(current);
  const { paper, ink } = AD_COLOURS[current.colour];
  const ratio = contrast(paper, ink).toFixed(1);
  const set = (part: Partial<Campaign>) =>
    edit({ campaigns: draft.campaigns.map((c) => (c.id === current.id ? { ...c, ...part } : c)) });

  return (
    <div className="by-ads case-wide">
      <div className="by-panel by-ads__list">
        <h3 className="type-h4">{t.list}</h3>
        {VENUES.map((venue) => (
          <div key={venue} role="group" aria-label={page.venues[venue]}>
            <p className="case-label">{page.venues[venue]}</p>
            <ul>
              {draft.campaigns
                .filter((c) => c.venue === venue)
                .map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      aria-pressed={c.id === current.id}
                      onClick={() => setSelected(c.id)}
                    >
                      <i style={{ background: AD_COLOURS[c.colour].paper }} />
                      <span>
                        {t.names[c.id]}
                        <small>{!c.on ? t.off : passes(c) ? t.ready : t.failing}</small>
                      </span>
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        ))}
        <Choice
          legend={t.clock}
          options={DAYPARTS}
          names={t.times}
          value={m.time}
          onChange={(time) => dispatch({ type: "time", time })}
        />
      </div>

      <div className="by-panel by-ads__edit">
        <h3 className="type-h4">{t.names[current.id]}</h3>
        <div className="by-fields">
          <Toggle label={t.on} on={current.on} onChange={(on) => set({ on })} />
          <label className="by-field by-field--text">
            <span>
              {t.headline}
              <small id="by-headline-hint">
                {current.headline
                  ? fill(t.ownText, { n: current.headline.trim().length, max: MAX_HEADLINE })
                  : t.translated}
              </small>
            </span>
            <input
              type="text"
              value={current.headline}
              placeholder={kiosk.campaigns[current.id]}
              aria-describedby="by-headline-hint"
              aria-invalid={!checks.length}
              onChange={(event) => set({ headline: event.target.value })}
            />
          </label>
          <Choice
            legend={t.colour}
            options={COLOURS}
            names={t.colours}
            value={current.colour}
            onChange={(colour) => set({ colour })}
          />
          <Choice
            legend={t.motion}
            options={MOTIONS}
            names={t.motions}
            value={current.motion}
            onChange={(motion) => set({ motion })}
          />
          <Several
            legend={t.where}
            options={SPOTS}
            names={t.spots}
            value={current.spots}
            onChange={(spots) => set({ spots })}
          />
          <Several
            legend={t.when}
            options={DAYPARTS}
            names={t.times}
            value={current.times}
            onChange={(times) => set({ times })}
          />
        </div>
        <div className="by-verdict" role="status">
          <p className="case-label">{t.checksTitle}</p>
          <ul>
            {CHECKS.map((check) => (
              <li key={check} data-ok={checks[check]}>
                <KioskIcon name={checks[check] ? "check" : "alert"} />
                {fill(checks[check] ? t.checks[check].ok : t.checks[check].fail, {
                  ratio: lang === "en" ? ratio : ratio.replace(".", ","),
                  max: MAX_HEADLINE,
                })}
              </li>
            ))}
          </ul>
        </div>
        <PublishBar />
      </div>

      <div className="by-ads__previews" role="group" aria-label={t.preview}>
        <figure className="by-preview by-preview--portrait">
          <Ad campaign={current} t={kiosk} spot="start" />
          <figcaption className="case-label">{t.previews.portrait}</figcaption>
        </figure>
        <figure className="by-preview by-preview--landscape">
          <Ad campaign={current} t={kiosk} spot="start" />
          <figcaption className="case-label">{t.previews.landscape}</figcaption>
        </figure>
        <figure className="by-preview by-preview--banner">
          <Ad campaign={current} t={kiosk} spot="banner" />
          <figcaption className="case-label">{t.previews.banner}</figcaption>
        </figure>
      </div>
    </div>
  );
}
