import type { BlockNames } from "./kiosk";
import type { Banner, Campaign } from "./machine";

export type BuyonTag = "context" | "exploration";

type Titled = { title: string; detail: string };

/** What surrounds the screen: the hardware, and the remote management. */
export type SimulatorText = {
  hardware: string;
  hardwareNote: string;
  coins: string;
  insert: string;
  returnCredit: string;
  reader: string;
  card: string;
  phone: string;
  voucher: string;
  hatch: string;
  hatchEmpty: string;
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
  banner: string;
  banners: Record<Banner, string>;
  campaign: string;
  campaigns: Record<Campaign, string>;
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
  published: string;
  changes: string;
  waiting: string;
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
  screens: { start: string; home: string; basket: string; caption: string };
  contents: { label: string; items: { id: string; label: string }[] };
  problem: { kicker: string; title: string; body: string; goals: Titled[] };
  system: { kicker: string; title: string; body: string; parts: Titled[]; pathTitle: string; path: Titled[] };
  demo: { kicker: string; title: string; body: string; stepsTitle: string; steps: string[] };
  evolution: {
    kicker: string;
    title: string;
    body: string;
    before: string;
    after: string;
    pairs: { title: string; detail: string; beforeAlt: string; afterAlt: string }[];
    changesTitle: string;
    changes: Titled[];
  };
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
