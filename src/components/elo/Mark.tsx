import { LETTERS, LOGO, LOGO_BOX, type Letter } from "@/content/elo/brand";
import { OUTLINES, type OutlineName } from "@/content/elo/outlines";

/** The logo. Decorative unless it has a name. */
export function Mark({ label, className }: { label?: string; className?: string }) {
  return (
    <svg
      viewBox={LOGO_BOX}
      fill="currentColor"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path d={LOGO} />
    </svg>
  );
}

const CROPS: Record<Letter, string> = { e: "0 30 110 110", l: "160 95 110 110", o: "215 35 110 110" };

/** One letter so close that only the line is left. */
export function LetterCrop({ letter }: { letter: Letter }) {
  return (
    <svg viewBox={CROPS[letter]} fill="currentColor" aria-hidden="true">
      <path d={LETTERS[letter]} />
    </svg>
  );
}

/** Words in a typeface of elo, as a drawing that reads as the words. */
export function Drawn({ name, className }: { name: OutlineName; className?: string }) {
  const { text, box, d } = OUTLINES[name];
  return (
    <svg viewBox={box} fill="currentColor" role="img" aria-label={text} lang="pt" className={className}>
      <path d={d} />
    </svg>
  );
}
