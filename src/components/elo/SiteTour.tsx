"use client";

import { useRef, useState } from "react";
import MockGuide from "@/components/case/MockGuide";
import { fill } from "@/components/case/fill";
import type { EloContent } from "@/content/elo/types";
import type { Lang } from "@/lib/i18n";
import { Choice } from "./controls";

type Device = "desktop" | "mobile";

/** Size of each capture and where its seven parts start, measured on the page in its own pixels. */
const CAPTURES: Record<Lang, Record<Device, { width: number; height: number; page: number; tops: readonly number[] }>> = {
  pt: {
    desktop: { width: 1280, height: 6751, page: 6751, tops: [0, 800, 1489, 2187, 3097, 3960, 4988] },
    mobile: { width: 640, height: 15605, page: 9509, tops: [0, 844, 1672, 3054, 4381, 5169, 7456] },
  },
  en: {
    desktop: { width: 1280, height: 6605, page: 6605, tops: [0, 800, 1408, 2107, 3016, 3879, 4842] },
    mobile: { width: 640, height: 15559, page: 9481, tops: [0, 844, 1637, 3020, 4346, 5151, 7415] },
  },
};

export default function SiteTour({ t, lang }: { t: EloContent["site"]["lab"]; lang: Lang }) {
  const frame = useRef<HTMLDivElement>(null);
  const [device, setDevice] = useState<Device>("desktop");
  const [part, setPart] = useState(0);
  const capture = CAPTURES[lang][device];

  const show = (index: number) => {
    const el = frame.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ top: (capture.tops[index] / capture.page) * el.scrollHeight, behavior: calm ? "auto" : "smooth" });
  };

  const follow = () => {
    const el = frame.current;
    if (!el) return;
    // The part that holds a point a third of the way down the frame
    const at = ((el.scrollTop + el.clientHeight / 3) / el.scrollHeight) * capture.page;
    setPart(Math.max(0, capture.tops.findLastIndex((top) => top <= at)));
  };

  return (
    <div className="el-tour">
      <div className="el-lab__side">
        <MockGuide title={t.guide} steps={t.steps} />
        <Choice
          legend={t.device}
          options={[
            ["desktop", t.devices.desktop],
            ["mobile", t.devices.mobile],
          ]}
          value={device}
          onChange={(next) => {
            setDevice(next);
            setPart(0);
            frame.current?.scrollTo({ top: 0 });
          }}
        />
        <div className="el-tour__parts" role="group" aria-label={t.parts}>
          {t.items.map(({ title, detail }, index) => (
            <button key={title} type="button" aria-pressed={index === part} onClick={() => show(index)}>
              <span className="el-strong">{title}</span>
              <span className="type-nota">{detail}</span>
            </button>
          ))}
        </div>
      </div>
      <div
        ref={frame}
        className="el-tour__frame"
        data-device={device}
        tabIndex={0}
        role="region"
        aria-label={t.frame}
        onScroll={follow}
      >
        {/* A whole page in one picture: already compressed at the size it is shown */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={device}
          src={`/images/elo/site-${device}-${lang}.webp`}
          alt={fill(t.alt, { device: t.devices[device].toLowerCase() })}
          width={capture.width}
          height={capture.height}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
