import type { CSSProperties } from "react";
import { FORMATS, heightOf, type Slot } from "@/content/gallery/layout";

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
