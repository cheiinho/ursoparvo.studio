/** What the operator writes about a product, and what a picture needs before it reaches a machine. */
import type { Config, ProductId, Sold } from "./machine";

export const MAX_NAME = 24;
export const MAX_DETAIL = 60;
export const DISCOUNTS = [10, 20, 30, 50] as const;
export const MIN_PRICE = 10;
export const MAX_PRICE = 5000;
/** The shorter side of a picture, in pixels, to stay sharp on the glass. */
export const MIN_SIDE = 500;
/** A square cropped by hand is rarely exact. */
const NEARLY_SQUARE = 0.95;

export type Picture = {
  src: string;
  /** Nothing behind the product, so it sits on the tile by itself. */
  clear: boolean;
  /** Colour of the light behind it, taken from the picture itself. */
  light: string;
};

export const PICTURE_CHECKS = ["shape", "size", "clear"] as const;
export type PictureCheck = (typeof PICTURE_CHECKS)[number];

/** Shape and size are rules. A clear background is only better. */
export function checkPicture(p: { width: number; height: number; clear: boolean }): Record<PictureCheck, boolean> {
  return {
    shape: p.width / p.height >= NEARLY_SQUARE,
    size: Math.min(p.width, p.height) >= MIN_SIDE,
    clear: p.clear,
  };
}

export const fits = (checks: Record<PictureCheck, boolean>) => checks.shape && checks.size;

/** The edges of what is drawn, so every product fills the same safe area. Null when nothing is. */
export function drawnArea(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
): { x: number; y: number; width: number; height: number; clear: boolean } | null {
  let [left, top, right, bottom] = [width, height, -1, -1];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (pixels[(y * width + x) * 4 + 3] < 16) continue;
      if (x < left) left = x;
      if (x > right) right = x;
      if (y < top) top = y;
      if (y > bottom) bottom = y;
    }
  }
  if (right < 0) return null;
  const corners = [0, width - 1, (height - 1) * width, height * width - 1];
  return {
    x: left,
    y: top,
    width: right - left + 1,
    height: bottom - top + 1,
    clear: corners.every((at) => pixels[at * 4 + 3] < 16),
  };
}

/** "1,20", "1.2" and "1.20 €" are the same price. Null when it is not one. */
export function centsOf(text: string): number | null {
  const clean = text.replace(/[€\s]/g, "").replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null;
  const cents = Math.round(Number(clean) * 100);
  return cents >= MIN_PRICE && cents <= MAX_PRICE ? cents : null;
}

export const NEEDS = ["picture", "name"] as const;
export type Need = (typeof NEEDS)[number];

/** A product of our own already has a picture and a name. A new one has to be given both. */
export function missing(id: ProductId, sold: Sold): Need[] {
  if (id !== "fresh" || !sold.on) return [];
  return NEEDS.filter((need) => (need === "picture" ? !sold.picture : !sold.name.trim()));
}

export const complete = (config: Config) =>
  (Object.keys(config.products) as ProductId[]).every((id) => missing(id, config.products[id]).length === 0);
