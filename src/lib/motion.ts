/** Value of `data-hold` on a piece that waits below the screen. */
export const WAIT = "wait";

/** Scenes, charts and pictures of a section: whatever is not text or a list of its own. */
const SCENE =
  ".case-section > :not(p, h2, h3, h4, dl, details, .case-section__head, .case-cards, .case-steps, .case-whatifs, .case-outcome, .case-group, .case-measure)";

/** What moves when the reader gets to it. The same groups have their motion in motion.css. */
export const MOVES = [
  ".home-statement",
  ".home-studio h2",
  ".work-table__row",
  ".case-section > h2",
  ".case-overview > .case-wide",
  SCENE,
  ".case-numbers > li",
  ".case-cards > li",
  ".case-steps > li",
  ".case-whatifs > li",
  ".case-checklist li",
  ".gg-overture .gg-tile__button",
].join(", ");

/** Name a case keeps from the list to its own page, so its title travels between them. */
export const caseTitle = (slug: string) => `case-${slug}`;
