import type { CaseContents, CaseNote, CaseOpening, Estimate } from "@/content/case";
import type { TwoTone } from "@/content/dict/types";
import type { PrefId } from "./prefs";

export type KioskTag = "context" | "exploration";

type Titled = { title: string; detail: string };
type Chapter = { head: TwoTone; body: string };
type Check = { title: string; items: string[] };

/** Words between braces are filled in by the drawings. */
export type KioskContent = {
  meta: { title: string; description: string };
  labels: Record<KioskTag, string>;
  play: { play: string; pause: string };
  opening: CaseOpening;
  notes: readonly CaseNote[];
  /** The five moments of a purchase. */
  hero: { caption: string; steps: { title: string }[] };
  contents: CaseContents;
  problem: Chapter & {
    drawing: {
      before: Titled;
      after: Titled;
      key: Record<"choose" | "pay" | "deliver", string>;
      saved: string;
      one: string;
      many: string;
      note: string;
    };
  };
  estimate: Estimate;
  demo: Chapter & {
    reader: string;
    hatch: string;
    /** What each piece of the machine is for, written beside it. */
    notes: Record<"glass" | "hatch" | "screen" | "reader", string>;
    /** A good day, then the three faults, in the order of `FAULTS`. */
    scenes: Titled[];
  };
  process: Chapter & {
    drawing: Record<"alt" | "person" | "seated" | "standing" | "screen" | "normal" | "lowered" | "reached" | "missed", string> & {
      targets: Titled[];
    };
  };
  access: Chapter & {
    drawing: { aids: Record<PrefId, Titled>; note: string };
    normsTitle: string;
    columns: { norm: string; asks: string; does: string };
    norms: { name: string; href: string; asks: string; does: string }[];
  };
  brand: Chapter & {
    /** No brand, then one look for each of `BRANDS`. */
    drawing: { alt: string; looks: Titled[] };
    fixed: Check;
    open: Check;
  };
  platform: Chapter & {
    drawing: Record<"desk" | "machine" | "tone" | "passes" | "fails" | "kept" | "up" | "cheaper" | "dearer", string> & {
      tabs: (Titled & { task: string })[];
    };
  };
  anywhere: Chapter & {
    alt: string;
    steps: Titled[];
    question: Titled;
  };
  outcome: Chapter & {
    delivered: Check;
    added: Check;
    limitsTitle: string;
    limits: string[];
  };
};
