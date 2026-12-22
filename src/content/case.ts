import type { IconName } from "@/components/case/Icon";

export type CaseItem = { id: string; label: string; icon?: IconName };

/** A tab of the first row. The same kind of part has the same icon in every case. */
export type CasePart = CaseItem & { icon: IconName };

/** How a case is divided. Shared by the four cases, so they open and read alike. */
export type CaseContents = {
  /** Accessible name of the tabs. */
  label: string;
  /** Before the name of the tab that follows. */
  next: string;
  /** The first tab: picture, result, figures and facts. */
  overview: string;
  /** The other tabs. Each takes the id of the first section it holds. */
  parts: readonly CasePart[];
  /** Every section, in the order of the page. */
  items: readonly CaseItem[];
};
