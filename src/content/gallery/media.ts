import type { Count, Format } from "./layout";

export const MEDIA_IDS = [
  "headlight",
  "coupe",
  "canyon",
  "street",
  "beetle",
  "parking",
  "road",
  "sunset",
  "convertible",
  "driver",
  "city",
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

/** Demo library: stock photographs with no visible brand, in all six source proportions. */
export const MEDIA: Record<MediaId, Media> = {
  headlight: photo("headlight", "2:3"),
  coupe: photo("coupe", "2:3"),
  canyon: photo("canyon", "2:3"),
  street: video("street", "9:16"),
  beetle: photo("beetle", "1:1"),
  parking: photo("parking", "1:1"),
  road: photo("road", "1:1"),
  sunset: photo("sunset", "3:2"),
  convertible: photo("convertible", "4:3"),
  driver: video("driver", "3:2"),
  city: video("city", "16:9"),
};

/** What each composition opens with, one file per slot. */
export const STARTING_MEDIA: Record<Count, readonly MediaId[]> = {
  3: ["city", "sunset", "driver"],
  4: ["road", "city", "convertible", "driver"],
  5: ["sunset", "beetle", "road", "city", "driver"],
  6: ["city", "beetle", "driver", "parking", "road", "sunset"],
  7: ["headlight", "sunset", "beetle", "driver", "street", "road", "city"],
  8: ["headlight", "beetle", "street", "driver", "coupe", "canyon", "sunset", "city"],
};
