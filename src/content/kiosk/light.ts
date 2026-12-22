/** Every product lights the place it stands in, like the shelf of a machine. */
import { PRODUCTS, type Config, type ProductId, type Shelf } from "./machine";

const LIGHTS: Partial<Record<ProductId, string>> = {
  cola: "#f0533f",
  water: "#45b4ff",
  iceTea: "#ffb21f",
  vinegar: "#5cc26c",
  cheese: "#ff9f1c",
  ketchup: "#ff5a4a",
  fries: "#ffc02e",
  bowl: "#6fcb4e",
  veggie: "#4fc2d8",
  soup: "#ff8b2b",
  cake: "#c9744a",
  fruit: "#ff5f7e",
};

const SHELVES: Record<Shelf, string> = {
  snacks: "#ffb21f",
  drinks: "#45b4ff",
  coffee: "#e39452",
  meals: "#f5954a",
  sides: "#ffc02e",
  desserts: "#ff7a92",
};

/** Neither warm nor cold, for a picture without colour of its own. */
const PLAIN = "#8fa9e8";

export function lightOf(config: Config, id: ProductId): string {
  return config.products[id].picture?.light ?? LIGHTS[id] ?? SHELVES[PRODUCTS[id].category];
}

/** The strongest colour of a picture, made bright enough to light a shelf. */
export function lightFrom(pixels: Uint8ClampedArray): string {
  // Colours that differ add up by direction, so a little green does not turn red into brown
  const wheel = new Array<number>(12).fill(0);
  const sums = Array.from({ length: 12 }, () => [0, 0]);
  let seen = 0;
  for (let at = 0; at < pixels.length; at += 4) {
    if (pixels[at + 3] < 128) continue;
    seen++;
    const [r, g, b] = [pixels[at], pixels[at + 1], pixels[at + 2]];
    const high = Math.max(r, g, b);
    const range = high - Math.min(r, g, b);
    if (range < 24) continue;
    const sixth = high === r ? ((g - b) / range + 6) % 6 : high === g ? (b - r) / range + 2 : (r - g) / range + 4;
    const slice = Math.floor(sixth * 2) % 12;
    const weight = (range * range) / 255;
    wheel[slice] += weight;
    sums[slice][0] += Math.cos((sixth * Math.PI) / 3) * weight;
    sums[slice][1] += Math.sin((sixth * Math.PI) / 3) * weight;
  }
  const best = Math.max(...wheel);
  if (seen === 0 || best / seen < 2) return PLAIN;
  const [x, y] = sums[wheel.indexOf(best)];
  return bright(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360);
}

function bright(hue: number): string {
  const [saturation, lightness] = [0.95, 0.6];
  const reach = saturation * Math.min(lightness, 1 - lightness);
  const part = (n: number) => {
    const k = (n + hue / 30) % 12;
    const value = lightness - reach * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(value * 255)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${part(0)}${part(8)}${part(4)}`;
}
