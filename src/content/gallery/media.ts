import type { Count, Format } from "./layout";

export const MEDIA_IDS = [
  "front",
  "headlight",
  "wheel",
  "mirror",
  "spoiler",
  "rear",
  "cockpit",
  "steering",
  "screen",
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

const photo = (id: MediaId, format: Format): Media => ({
  kind: "photo",
  format,
  image: `/images/gallery/car/${id}.webp`,
});

const video = (id: MediaId, format: Format): Media => ({
  kind: "video",
  format,
  image: `/images/gallery/car/${id}.webp`,
  video: `/images/gallery/car/${id}.mp4`,
});

/**
 * Demo library: one fictional car, exterior and interior, in all six source
 * proportions. The images are AI-generated and carry no brand. Two of them
 * appear in two framings: front and headlight, cockpit and steering.
 */
export const MEDIA: Record<MediaId, Media> = {
  front: photo("front", "2:3"),
  headlight: photo("headlight", "1:1"),
  wheel: photo("wheel", "1:1"),
  mirror: photo("mirror", "1:1"),
  spoiler: photo("spoiler", "2:3"),
  rear: photo("rear", "4:3"),
  cockpit: video("cockpit", "16:9"),
  steering: video("steering", "9:16"),
  screen: photo("screen", "16:9"),
  cabin: photo("cabin", "3:2"),
  seat: photo("seat", "2:3"),
};

/** What each composition opens with, one file per slot. */
export const STARTING_MEDIA: Record<Count, readonly MediaId[]> = {
  3: ["rear", "cockpit", "cabin"],
  4: ["wheel", "rear", "cockpit", "cabin"],
  5: ["rear", "headlight", "wheel", "cockpit", "cabin"],
  6: ["rear", "wheel", "cockpit", "mirror", "headlight", "screen"],
  7: ["front", "cockpit", "wheel", "rear", "seat", "mirror", "screen"],
  8: ["front", "wheel", "seat", "rear", "steering", "spoiler", "screen", "cabin"],
};
