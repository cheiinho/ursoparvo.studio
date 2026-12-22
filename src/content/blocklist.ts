import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Client and internal names that must never reach this repository. The list
 * itself lives outside it, in `../blocklist.txt` or wherever BLOCKLIST_FILE
 * points, because a public list of forbidden names gives them away.
 *
 * One term per line. A line that starts with "=" is matched with its exact
 * casing, for names that are also ordinary words. "#" starts a comment.
 */
const FILE = process.env.BLOCKLIST_FILE ?? join(process.cwd(), "..", "blocklist.txt");

export const HAS_BLOCKLIST = existsSync(FILE);

const escape = (term: string) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const BLOCKLIST: readonly RegExp[] = HAS_BLOCKLIST
  ? readFileSync(FILE, "utf8")
      .split(/\r?\n/)
      .filter((line) => line.trim() && !line.startsWith("#"))
      .map((line) =>
        line.startsWith("=")
          ? new RegExp(`\\b${escape(line.slice(1))}`)
          : new RegExp(`(?<![\\p{L}\\p{N}])${escape(line.trim())}(?![\\p{L}\\p{N}])`, "iu"),
      )
  : [];

if (!HAS_BLOCKLIST) {
  console.warn(`Client-name check SKIPPED, not passed: no list at ${FILE}. See README.md.`);
} else if (BLOCKLIST.length === 0) {
  throw new Error(`The client-name list at ${FILE} is empty.`);
}
