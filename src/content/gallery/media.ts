import type { Count, Format } from "./layout";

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

export type Media = {
  kind: "photo" | "video";
  /** Proportion of the file as supplied. */
  format: Format;
  /** Photograph, or the video's poster. */
  image: string;
  video?: string;
};

const file = (name: string) => `/images/gallery/car/${name}`;

const photo = (name: string, format: Format): Media => ({
  kind: "photo",
  format,
  image: file(`${name}.webp`),
});

/** The files carry no audio track. */
const video = (name: string, format: Format): Media => ({
  kind: "video",
  format,
  image: file(`${name}.webp`),
  video: file(`${name}.mp4`),
});

/**
 * Demo library: one fictional car, exterior and interior, in all six source
 * proportions. Images and videos are AI-generated and carry no brand. 16:9 and
 * 9:16 are always the film; every other proportion is a still.
 */
export const MEDIA: Record<MediaId, Media> = {
  film: video("film", "16:9"),
  filmTall: video("film-tall", "9:16"),
  front: photo("front", "2:3"),
  headlight: photo("headlight", "1:1"),
  wheel: photo("wheel", "1:1"),
  mirror: photo("mirror", "1:1"),
  spoiler: photo("spoiler", "2:3"),
  rear: photo("rear", "4:3"),
  dashboard: photo("dashboard", "3:2"),
  steeringWheel: photo("steering-wheel", "2:3"),
  display: photo("display", "3:2"),
  cabin: photo("cabin", "3:2"),
  seat: photo("seat", "2:3"),
};

/**
 * What each composition opens with, one file per slot. All of them carry
 * the film, and those with portrait tiles also its vertical cut.
 */
export const STARTING_MEDIA: Record<Count, readonly MediaId[]> = {
  3: ["film", "rear", "cabin"],
  4: ["wheel", "film", "rear", "dashboard"],
  5: ["film", "headlight", "wheel", "dashboard", "cabin"],
  6: ["film", "wheel", "dashboard", "mirror", "headlight", "rear"],
  7: ["front", "film", "wheel", "rear", "filmTall", "mirror", "display"],
  8: ["filmTall", "wheel", "seat", "rear", "front", "spoiler", "display", "film"],
};
