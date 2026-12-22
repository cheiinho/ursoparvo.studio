/** Desks taken on each open day of the improved screen. The same in both languages. */
const seats = (list: string) => list.split(" ").map((n) => n.padStart(3, "0"));

export const TAKEN: readonly (readonly string[])[] = [
  seats("1 2 4 5 6 7 8 9 10 12 13 15 17 18 19 20 22 24"),
  seats("1 3 4 6 7 8 9 11 12 13 15 16 18 19 21 22 23 24"),
  seats("2 3 5 8 9 10 12 15 17 20 21 23"),
  seats("1 4 5 6 8 9 11 13 15 16 18 19 22 24"),
  seats("1 2 3 4 5 7 8 9 10 12 13 15 17 18 20 21 23 24"),
  seats("3 4 6 8 9 11 12 13 15 19 20 22 23"),
  seats("2 8 9 15 18 21"),
];
