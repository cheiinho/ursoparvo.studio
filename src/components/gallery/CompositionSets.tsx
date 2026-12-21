"use client";

import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { COMPOSITIONS, COUNTS, TILE_FORMATS } from "@/content/gallery/layout";
import { MEDIA, STARTING_MEDIA } from "@/content/gallery/media";
import type { DemoContent, GalleryContent } from "@/content/gallery/types";
import Choice from "./Choice";
import { DEVICES, type Device, slotStyle } from "./layout-style";

/** Every composition at once, on the device the reader picks. Uses the component's own grid. */
export default function CompositionSets({
  content: c,
  devices,
}: {
  content: GalleryContent["compositions"];
  devices: DemoContent["devices"];
}) {
  const [device, setDevice] = useState<Device>("desktop");
  const layout = device === "phone" ? "list" : "grid";

  return (
    <div className="gg-sets">
      <Choice
        legend={c.device}
        options={DEVICES.map((value) => ({ value, label: devices[value] }))}
        value={device}
        onChange={setDevice}
      />
      <p className="type-nota text-secondary" aria-live="polite">
        {c.deviceNotes[device]}
      </p>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
        <ul className={`gg-sets__list gg-sets__list--${device}`}>
          {COUNTS.map((count) => {
            const slots = COMPOSITIONS[count];
            const used = TILE_FORMATS.flatMap((format) => {
              const n = slots.filter((slot) => slot.format === format).length;
              return n ? [`${n} × ${format}`] : [];
            });
            return (
              <motion.li key={count} layout="position" layoutDependency={device}>
                <h3 className="type-h5">{c.tiles.replace("{n}", String(count))}</h3>
                <p className="type-nota text-secondary">{used.join(", ")}</p>
                <div className="gg-sets__frame" aria-hidden="true">
                  <div className="gg-grid" data-layout={layout}>
                    {slots.map((slot, index) => {
                      const id = STARTING_MEDIA[count][index];
                      return (
                        <motion.div
                          key={id}
                          className="gg-tile gg-sets__tile"
                          style={slotStyle(slot)}
                          layout
                          layoutDependency={device}
                        >
                          <Image src={MEDIA[id].image} alt="" fill sizes="280px" />
                          <span>{index + 1}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </MotionConfig>
    </div>
  );
}
