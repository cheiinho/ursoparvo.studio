import type { IconName } from "@/components/case/Icon";

export type CaseItem = { id: string; label: string; icon?: IconName };

/** A part of the index. The same kind of part has the same icon in every case. */
export type CasePart = CaseItem & { icon: IconName };

/** How a case is divided. Shared by the four cases, so they open and read alike. */
export type CaseContents = {
  /** Name of the index, over the list on a phone. */
  label: string;
  /** Before the name of the part or piece that follows. */
  next: string;
  /** Closes the index on a phone. */
  close: string;
  /** The first part: picture, result, figures and facts. */
  overview: string;
  /** The other parts. Each takes the id of the first section it holds. */
  parts: readonly CasePart[];
  /** Every section, in the order of the page. */
  items: readonly CaseItem[];
};
