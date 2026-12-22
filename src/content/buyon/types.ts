import type { CampaignId, Check, Daypart, Motion, Spot, AdColour } from "./campaigns";
import type { BlockNames } from "./kiosk";
import type { Format, Venue } from "./machine";

export type BuyonTag = "context" | "exploration";

type Titled = { title: string; detail: string };

export type Place = { code: string; name: string; city: string; venue: Venue };

/** What surrounds the screen: the hardware, the operator and the phone. */
export type SimulatorText = {
  venue: string;
  venues: Record<Venue, string>;
  format: string;
  formats: Record<Format, string>;
  scenarios: Record<Venue, Record<Format, Titled>>;
  keys: Record<"label" | "plug" | "unplug" | "back" | "previous" | "ok" | "next", string>;
  hardware: string;
  hardwareNote: string;
  coins: string;
  insert: string;
  returnCredit: string;
  reader: string;
  card: string;
  phoneTap: string;
  voucher: string;
  hatch: string;
  hatchEmpty: string;
  counter: string;
  counterEmpty: string;
  collect: string;
  faults: string;
  refuse: string;
  jam: string;
  remote: string;
  remoteNote: string;
  tabs: { layout: string; products: string; machine: string };
  blocks: BlockNames;
  /** Both use {block}. */
  up: string;
  down: string;
  theme: string;
  themes: { light: string; dark: string };
  combo: string;
  service: string;
  columns: { product: string; price: string; offer: string; onSale: string; stock: string };
  /** Both use {product}. */
  cheaper: string;
  dearer: string;
  restock: string;
  publish: string;
  publishing: Record<"published" | "changes" | "waiting" | "blocked", string>;
  ads: {
    list: string;
    names: Record<CampaignId, string>;
    ready: string;
    failing: string;
    off: string;
    clock: string;
    times: Record<Daypart, string>;
    on: string;
    headline: string;
    translated: string;
    ownText: string;
    colour: string;
    colours: Record<AdColour, string>;
    motion: string;
    motions: Record<Motion, string>;
    where: string;
    spots: Record<Spot, string>;
    when: string;
    checksTitle: string;
    checks: Record<Check, { ok: string; fail: string }>;
    preview: string;
    previews: Record<Format | "banner", string>;
  };
  phone: {
    label: string;
    tabs: { find: string; settings: string };
    findTitle: string;
    search: string;
    found: string;
    nothing: string;
    list: Place[];
    places: string;
    summary: string;
    pay: string;
    handover: string;
    paid: string;
    paidBody: string;
    release: string;
    another: string;
    settingsTitle: string;
    settingsBody: string;
  };
};

export type BuyonContent = {
  meta: { title: string; description: string };
  labels: Record<BuyonTag, string>;
  cover: {
    kicker: string;
    title: string;
    subtitle: string;
    lead: string;
    facts: { term: string; detail: string; tags?: boolean }[];
    numbers: { value: string; label: string }[];
    resultLabel: string;
    result: string;
    disclosure: string;
  };
  hero: { vending: string; restaurant: string; caption: string };
  contents: { label: string; items: { id: string; label: string }[] };
  problem: { kicker: string; title: string; body: string; goals: Titled[]; origin: string };
  process: {
    kicker: string;
    title: string;
    body: string;
    steps: Titled[];
    legend: Record<"picture" | "text" | "touch" | "main" | "reach", string>;
    decisionsTitle: string;
    decisions: Titled[];
  };
  access: {
    kicker: string;
    title: string;
    body: string;
    reach: { title: string; detail: string; high: string; low: string; floor: string; alt: string };
    placesTitle: string;
    places: { title: string; points: string[] }[];
    normsTitle: string;
    columns: { norm: string; asks: string; does: string };
    norms: { name: string; href: string; asks: string; does: string }[];
    beyondTitle: string;
    beyond: Titled[];
  };
  demo: { kicker: string; title: string; body: string; stepsTitle: string; steps: string[] };
  ads: { kicker: string; title: string; body: string; rules: Titled[] };
  anywhere: { kicker: string; title: string; body: string; pathTitle: string; path: Titled[] };
  outcome: {
    kicker: string;
    title: string;
    body: string;
    delivered: { title: string; items: string[] };
    added: { title: string; items: string[] };
    limitsTitle: string;
    limits: string[];
  };
  ui: SimulatorText;
};
