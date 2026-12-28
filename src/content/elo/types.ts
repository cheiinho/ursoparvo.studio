import type { eloPt } from "./pt";

/** The Portuguese copy sets the shape; the English one has to match it, field by field. */
export type EloContent = typeof eloPt;

export type EloTag = keyof EloContent["labels"];
