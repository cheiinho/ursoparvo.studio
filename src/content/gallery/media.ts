import type { Count, Focus, Format } from "./layout";
import type { Line } from "./types";

export const MEDIA_IDS = [
  "film",
  "filmTall",
  "front",
  "headlight",
  "wheel",
  "mirror",
  "spoiler",
  "rear",
  "dashboard",
  "steeringWheel",
  "display",
  "cabin",
  "seat",
] as const;

export type MediaId = (typeof MEDIA_IDS)[number];

/** The same film twice: as supplied, and at a third of the weight for phones. */
export type Video = { full: string; small: string };

export type Media = {
  kind: "photo" | "video";
  /** Proportion of the file as supplied. */
  format: Format;
  /** Where the crop is held until someone moves it. */
  focus: Focus;
  /** Photograph, or the video's poster. */
  image: string;
  video?: Video;
};

const file = (name: string) => `/images/gallery/car/${name}`;

const photo = (name: string, format: Format, x = 50, y = 50): Media => ({
  kind: "photo",
  format,
  focus: { x, y },
  image: file(`${name}.webp`),
});

/** The files carry no audio track. */
const video = (name: string, format: Format, x = 50, y = 50): Media => ({
  kind: "video",
  format,
  focus: { x, y },
  image: file(`${name}.webp`),
  video: { full: file(`${name}.mp4`), small: file(`${name}-small.mp4`) },
});

/**
 * Demo library: one fictional car, exterior and interior, in all six source
 * proportions. Images and videos are AI-generated and carry no brand. 16:9 and
 * 9:16 are always the film; every other proportion is a still.
 */
export const MEDIA: Record<MediaId, Media> = {
  film: video("film", "16:9"),
  filmTall: video("film-tall", "9:16"),
  front: photo("front", "2:3", 48, 38),
  headlight: photo("headlight", "1:1", 62, 42),
  wheel: photo("wheel", "1:1"),
  mirror: photo("mirror", "1:1", 60, 42),
  spoiler: photo("spoiler", "2:3", 62, 56),
  rear: photo("rear", "4:3", 60, 37),
  dashboard: photo("dashboard", "3:2", 40, 50),
  steeringWheel: photo("steering-wheel", "2:3", 55, 53),
  display: photo("display", "3:2", 58, 34),
  cabin: photo("cabin", "3:2", 72, 45),
  seat: photo("seat", "2:3", 45, 50),
};

/**
 * What each composition opens with, one file per slot. Each carries the film
 * once: the horizontal and the vertical cut never share a grid.
 */
export const STARTING_MEDIA: Record<Count, readonly MediaId[]> = {
  3: ["film", "rear", "cabin"],
  4: ["wheel", "film", "rear", "dashboard"],
  5: ["film", "headlight", "wheel", "dashboard", "cabin"],
  6: ["film", "wheel", "dashboard", "mirror", "headlight", "rear"],
  7: ["front", "film", "wheel", "rear", "seat", "mirror", "display"],
  8: ["filmTall", "wheel", "seat", "rear", "front", "spoiler", "display", "cabin"],
};

/** Four subjects per theme, for the composition of four. Luxury stays still: no film. */
export const THEME_MEDIA: Record<Line, readonly MediaId[]> = {
  core: ["headlight", "film", "display", "dashboard"],
  sport: ["wheel", "film", "rear", "dashboard"],
  luxury: ["mirror", "cabin", "headlight", "display"],
};

/**
 * Puts `next` on a tile. A tile that already holds it, or holds the other cut
 * of the film, takes the outgoing file, so a grid never repeats either.
 */
export function placeMedia(media: readonly MediaId[], tile: number, next: MediaId): MediaId[] {
  const clashes = (held: MediaId) =>
    held === next || (MEDIA[held].kind === "video" && MEDIA[next].kind === "video");
  return media.map((held, index) => {
    if (index === tile) return next;
    return clashes(held) ? media[tile] : held;
  });
}
