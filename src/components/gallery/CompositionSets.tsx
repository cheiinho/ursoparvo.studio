"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import * as m from "framer-motion/m";
import Image from "next/image";
import { useState } from "react";
import { COMPOSITIONS, COUNTS, TILE_FORMATS } from "@/content/gallery/layout";
import { MEDIA, STARTING_MEDIA } from "@/content/gallery/media";
import type { DemoContent, GalleryContent } from "@/content/gallery/types";
import Choice from "./Choice";
import { DEVICES, type Device, focusStyle, slotStyle } from "./layout-style";
import LoopingVideo from "./LoopingVideo";
import { useAutoplay } from "./preferences";
import Icon from "@/components/case/Icon";

/** The code that moves the tiles arrives after the page. */
const travel = () => import("./motionFeatures").then((features) => features.default);

/** Every composition at once, on the device the reader picks. Uses the component's own grid. */
export default function CompositionSets({
  content: c,
  ui,
}: {
  content: GalleryContent["compositions"];
  ui: DemoContent;
}) {
  const [device, setDevice] = useState<Device>("desktop");
  const autoplay = useAutoplay();
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? autoplay;
  const layout = device === "phone" ? "list" : "grid";

  return (
    <div className="gg-sets">
      <Choice
        legend={c.device}
        options={DEVICES.map((value) => ({ value, label: ui.devices[value] }))}
        value={device}
        onChange={setDevice}
      />
      <p className="type-nota text-secondary" aria-live="polite">
        {c.deviceNotes[device]}
      </p>
      <button type="button" className="gg-button" onClick={() => setChoice(!playing)}>
        <Icon name={playing ? "hold" : "play"} inline />
        {playing ? ui.pause : ui.play}
      </button>
      <LazyMotion features={travel}>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
        <ul
          className={`gg-sets__list gg-sets__list--${device}`}
          tabIndex={0}
          aria-label={c.head.subject}
        >
          {COUNTS.map((count) => {
            const slots = COMPOSITIONS[count];
            const used = TILE_FORMATS.flatMap((format) => {
              const n = slots.filter((slot) => slot.format === format).length;
              return n ? [`${n} × ${format}`] : [];
            });
            return (
              <m.li key={count} layout="position" layoutDependency={device}>
                <h3 className="type-h5">{c.tiles.replace("{n}", String(count))}</h3>
                <p className="type-nota text-secondary">{used.join(", ")}</p>
                <div className="gg-sets__frame" aria-hidden="true">
                  <div className="gg-grid" data-layout={layout}>
                    {slots.map((slot, index) => {
                      const id = STARTING_MEDIA[count][index];
                      const { image, video } = MEDIA[id];
                      return (
                        <m.div
                          key={id}
                          className="gg-tile gg-sets__tile"
                          style={{ ...slotStyle(slot), ...focusStyle(id, slot.format) }}
                          layout
                          layoutDependency={device}
                        >
                          <Image src={image} alt="" fill sizes="280px" />
                          {video ? <LoopingVideo video={video} playing={playing} /> : null}
                          <span>{index + 1}</span>
                        </m.div>
                      );
                    })}
                  </div>
                </div>
              </m.li>
            );
          })}
        </ul>
      </MotionConfig>
      </LazyMotion>
    </div>
  );
}
