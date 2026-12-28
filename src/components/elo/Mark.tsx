import { LOGO, LOGO_BOX } from "@/content/elo/brand";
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

/** Words in a typeface of elo, as a drawing that reads as the words. */
export function Drawn({ name, className }: { name: OutlineName; className?: string }) {
  const { text, box, d } = OUTLINES[name];
  return (
    <svg viewBox={box} fill="currentColor" role="img" aria-label={text} lang="pt" className={className}>
      <path d={d} />
    </svg>
  );
}
