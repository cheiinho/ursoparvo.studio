/** Campaigns are real text over a colour, so they can be read aloud, enlarged and checked. */
import type { ProductId, Venue } from "./machine";

export const DAYPARTS = ["morning", "afternoon", "evening"] as const;
export type Daypart = (typeof DAYPARTS)[number];

export const CAMPAIGN_IDS = ["pair", "water", "coffee", "menu", "garden"] as const;
export type CampaignId = (typeof CAMPAIGN_IDS)[number];

export const SPOTS = ["start", "banner"] as const;
export type Spot = (typeof SPOTS)[number];

export const AD_COLOURS = {
  ink: { paper: "#0a0a0a", ink: "#ffffff" },
  graphite: { paper: "#424242", ink: "#ffffff" },
  paper: { paper: "#ececec", ink: "#0a0a0a" },
  yellow: { paper: "#ffff50", ink: "#ffffff" },
} as const;
export type AdColour = keyof typeof AD_COLOURS;

export const MOTIONS = ["still", "short", "loop"] as const;
export type Motion = (typeof MOTIONS)[number];

export type Campaign = {
  id: CampaignId;
  venue: Venue;
  pictures: readonly ProductId[];
  on: boolean;
  /** Written by the operator, in one language. Empty means the translated line. */
  headline: string;
  colour: AdColour;
  motion: Motion;
  spots: readonly Spot[];
  times: readonly Daypart[];
};

const campaign = (
  id: CampaignId,
  venue: Venue,
  pictures: readonly ProductId[],
  colour: AdColour,
  times: readonly Daypart[] = DAYPARTS,
): Campaign => ({
  id,
  venue,
  pictures,
  colour,
  times,
  on: true,
  headline: "",
  motion: "short",
  spots: SPOTS,
});

export const INITIAL_CAMPAIGNS: readonly Campaign[] = [
  campaign("pair", "vending", ["cola", "vinegar"], "ink", ["afternoon", "evening"]),
  campaign("water", "vending", ["water"], "graphite"),
  campaign("coffee", "vending", ["espresso"], "paper", ["morning"]),
  campaign("menu", "restaurant", ["burger"], "graphite", ["afternoon", "evening"]),
  campaign("garden", "restaurant", ["bowl"], "paper"),
];

/** WCAG relative luminance contrast, from 1 to 21. */
export function contrast(a: string, b: string): number {
  const light = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((at) => {
      const c = parseInt(hex.slice(at, at + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const MIN_CONTRAST = 7;
export const MAX_HEADLINE = 40;

export const CHECKS = ["contrast", "motion", "length", "shown"] as const;
export type Check = (typeof CHECKS)[number];

/** What a campaign has to pass before it can reach a machine. */
export function checkCampaign(c: Campaign): Record<Check, boolean> {
  const { paper, ink } = AD_COLOURS[c.colour];
  return {
    contrast: contrast(paper, ink) >= MIN_CONTRAST,
    motion: c.motion !== "loop",
    length: c.headline.trim().length <= MAX_HEADLINE,
    shown: c.spots.length > 0 && c.times.length > 0,
  };
}

export const passes = (c: Campaign) => !c.on || Object.values(checkCampaign(c)).every(Boolean);

/** Takes turns between people, never while someone is reading it. */
export function campaignFor(
  all: readonly Campaign[],
  { venue, time, visits, spot }: { venue: Venue; time: Daypart; visits: number; spot: Spot },
): Campaign | null {
  const live = all.filter(
    (c) => c.on && c.venue === venue && c.times.includes(time) && c.spots.includes(spot),
  );
  return live.length > 0 ? live[visits % live.length] : null;
}
