/**
 * Commits per day in the repository of elo, counted with `git log` on 14 July 2026, its last day.
 * The commit of the starting template is left out.
 */
export const COMMITS: readonly (readonly [day: string, commits: number])[] = [
  ["2026-05-05", 225],
  ["2026-05-06", 77],
  ["2026-05-07", 26],
  ["2026-05-08", 95],
  ["2026-05-09", 3],
  ["2026-05-10", 1],
  ["2026-05-11", 15],
  ["2026-05-12", 9],
  ["2026-05-13", 8],
  ["2026-05-14", 14],
  ["2026-05-15", 7],
  ["2026-05-16", 12],
  ["2026-05-17", 5],
  ["2026-05-18", 2],
  ["2026-05-19", 19],
  ["2026-05-20", 18],
  ["2026-05-21", 61],
  ["2026-05-22", 10],
  ["2026-05-25", 10],
  ["2026-05-26", 2],
  ["2026-05-27", 8],
  ["2026-05-28", 1],
  ["2026-05-29", 6],
  ["2026-06-01", 7],
  ["2026-06-02", 7],
  ["2026-06-03", 4],
  ["2026-06-05", 8],
  ["2026-06-06", 30],
  ["2026-06-07", 10],
  ["2026-06-12", 1],
  ["2026-07-12", 1],
  ["2026-07-14", 1],
];

export const TOTAL = COMMITS.reduce((sum, [, commits]) => sum + commits, 0);

/** Commits that name an AI as co-author. A floor: not every tool signs. */
export const SIGNED_BY_AI = 259;

export const TESTS = 187;

/** First day of each stage of the work. */
export const STAGES = ["2026-05-05", "2026-05-08", "2026-05-19", "2026-05-25", "2026-06-12"] as const;

/** Commits of each stage, in order. */
export const stageDays = STAGES.map((start, index) =>
  COMMITS.filter(([day]) => day >= start && (!STAGES[index + 1] || day < STAGES[index + 1])),
);

export const sumOf = (days: typeof COMMITS) => days.reduce((sum, [, commits]) => sum + commits, 0);
