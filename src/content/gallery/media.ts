import type { Count, Format } from "./layout";

export const MEDIA_IDS = [
  "front",
  "shoulder",
  "signature",
  "headlamp",
  "bonnet",
  "door",
  "profile",
  "wheel",
  "cockpit",
  "screen",
  "console",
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
  image: `/images/gallery/${id}.webp`,
});

const video = (id: MediaId, format: Format): Media => ({
  kind: "video",
  format,
  image: `/images/gallery/${id}.webp`,
  video: `/images/gallery/${id}.mp4`,
});

/**
 * Demo library: one dark car, part by part, exterior and interior. Stock
 * photographs in one black and white treatment, with no visible brand and in
 * all six source proportions.
 */
export const MEDIA: Record<MediaId, Media> = {
  front: photo("front", "2:3"),
  shoulder: photo("shoulder", "2:3"),
  signature: photo("signature", "1:1"),
  headlamp: photo("headlamp", "4:3"),
  bonnet: photo("bonnet", "3:2"),
  door: photo("door", "1:1"),
  profile: video("profile", "16:9"),
  wheel: video("wheel", "9:16"),
  cockpit: video("cockpit", "3:2"),
  screen: photo("screen", "2:3"),
  console: photo("console", "1:1"),
};

/** What each composition opens with, one file per slot. */
export const STARTING_MEDIA: Record<Count, readonly MediaId[]> = {
  3: ["profile", "headlamp", "cockpit"],
  4: ["signature", "profile", "bonnet", "cockpit"],
  5: ["profile", "signature", "console", "bonnet", "cockpit"],
  6: ["profile", "signature", "cockpit", "door", "console", "bonnet"],
  7: ["shoulder", "profile", "door", "bonnet", "wheel", "console", "headlamp"],
  8: ["front", "console", "wheel", "bonnet", "screen", "shoulder", "headlamp", "profile"],
};
