import type { TwoTone } from "@/content/dict/types";

export type CaseItem = { id: string; label: string };

/** What could still go wrong, and how the design would answer. Proposed for this site, never tested. */
export type WhatIfs = {
  head: TwoTone;
  lede: string;
  riskLabel: string;
  answerLabel: string;
  items: readonly {
    title: string;
    risk: string;
    answer: string;
    /** A screen of the case that already answers this way. */
    look?: { label: string; target: string };
  }[];
};

/** A sum for something the project never measured. Always shown with its label and assumptions. */
export type Estimate = {
  tag: string;
  title: string;
  note: string;
  assumptionsLabel: string;
  assumptions: readonly { label: string; value: string }[];
  value: string;
  result: string;
};

/** The first screen of a case: its headline and a summary to read in 30 seconds. */
export type CaseOpening = TwoTone & {
  /** What it is and who for, the author’s role, how it was made and its status, in this order. */
  summary: readonly { term: string; detail: string }[];
  /** What the main picture shows. */
  pictureAlt: string;
  /** Under the picture: anonymity, reconstruction and generated images. */
  disclosure: string;
};

/** How a case is divided. Shared by every case, so they open and read alike. */
export type CaseContents = {
  /** Accessible name of the index. */
  label: string;
  /** The opening: headline, picture and summary. */
  overview: string;
  /** The other parts. Each takes the id of the first section it holds. */
  parts: readonly CaseItem[];
  /** Every section, in the order of the page. */
  items: readonly CaseItem[];
};

/** Where a number comes from, or what limits it. The text calls it with `[^id]`, in this order. */
export type CaseNote = { id: string; text: string };
