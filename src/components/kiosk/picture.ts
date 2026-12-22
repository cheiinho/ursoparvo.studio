import { checkPicture, drawnArea, fits, type Picture, type PictureCheck } from "@/content/kiosk/catalogue";
import { lightFrom } from "@/content/kiosk/light";

const TYPES = ["image/png", "image/jpeg", "image/webp"];
/** Enough for the largest place a product has on the glass. */
const LONGEST = 1000;

export type Reading = { checks: Record<PictureCheck, boolean>; picture: Picture | null };

function paper(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return { canvas, pen: canvas.getContext("2d", { willReadFrequently: true }) };
}

/**
 * Reads a picture in the browser, checks it and trims what is empty around the product.
 * It is never sent anywhere. Null when the file is not a picture.
 */
export async function readPicture(file: Blob): Promise<Reading | null> {
  if (!TYPES.includes(file.type)) return null;
  const image = await createImageBitmap(file).catch(() => null);
  if (!image) return null;
  const { width, height } = image;
  const scale = Math.min(1, LONGEST / Math.max(width, height));
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  const { canvas, pen } = paper(w, h);
  if (!pen) return null;
  pen.drawImage(image, 0, 0, w, h);
  image.close();
  const area = drawnArea(pen.getImageData(0, 0, w, h).data, w, h);
  if (!area) return null;
  const checks = checkPicture({ width, height, clear: area.clear });
  if (!fits(checks)) return { checks, picture: null };
  const trimmed = paper(area.width, area.height);
  trimmed.pen?.drawImage(canvas, -area.x, -area.y);
  const light = lightFrom(trimmed.pen?.getImageData(0, 0, area.width, area.height).data ?? new Uint8ClampedArray());
  return { checks, picture: { src: trimmed.canvas.toDataURL("image/webp", 0.9), clear: area.clear, light } };
}
