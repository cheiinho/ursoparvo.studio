import type { CSSProperties } from "react";
import {
  cropPosition,
  FORMATS,
  heightOf,
  type Focus,
  type Slot,
  type TileFormat,
} from "@/content/gallery/layout";
import { MEDIA, type MediaId } from "@/content/gallery/media";
import { LANGUAGES, type Language } from "@/content/gallery/types";

export const DEVICES = ["phone", "tablet", "desktop"] as const;
export type Device = (typeof DEVICES)[number];

/** Component width on each device, in px. */
export const DEVICE_WIDTH: Record<Device, number> = { phone: 390, tablet: 768, desktop: 1312 };

/** A slot's place on the grid and its proportion in the list, read by gallery.css. */
export const slotStyle = ({ format, column, top, span }: Slot) =>
  ({
    "--area": `${top + 1} / ${column + 1} / span ${heightOf(format, span)} / span ${span}`,
    "--format": FORMATS[format].join(" / "),
  }) as CSSProperties;

/** Holds the crop on the focal point, read by gallery.css. */
export const focusStyle = (id: MediaId, tile: TileFormat, focus: Focus = MEDIA[id].focus) => {
  const { x, y } = cropPosition(MEDIA[id].format, tile, focus);
  return { "--focus": `${x}% ${y}%` } as CSSProperties;
};

/** Everything an element needs to be set in a language. gallery.css reads the two sizes. */
export const inLanguage = (language: Language) => {
  const { tag, dir, size, leading } = LANGUAGES[language];
  const style = { "--script-size": size, "--script-leading": leading } as CSSProperties;
  return { lang: tag, dir, style };
};
