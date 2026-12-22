import { fill } from "@/components/case/fill";
import { DESKS } from "@/content/desks/rules";
import type { DesksContent } from "@/content/desks/types";

type PlanProps = {
  words: DesksContent["day"]["improved"];
  /** Desks that can be chosen. */
  free: readonly string[];
  chosen: string | null;
  /** Leave out for a picture of the plan. */
  onChoose?: (desk: string) => void;
  /** Hides who sits where, when no day is chosen. */
  empty?: boolean;
};

/** The floor seen from above: four rows of six desks, facing in pairs. */
export default function Plan({ words: t, free, chosen, onChoose, empty = false }: PlanProps) {
  return (
    <div className="dk-plan">
      <p className="dk-plan__window">{t.window}</p>
      <div className="dk-plan__desks" role={onChoose ? "group" : undefined} aria-label={onChoose ? t.plan : undefined}>
        {DESKS.map((desk) => {
          const person = empty ? undefined : t.people.find((p) => p.desk === desk);
          const isFree = free.includes(desk);
          const kind = desk === chosen ? "chosen" : person ? "person" : isFree ? "free" : "taken";
          const face = person ? person.initials : desk;
          if (!onChoose) {
            return (
              <span key={desk} className="dk-desk" data-kind={kind}>
                {face}
              </span>
            );
          }
          return (
            <button
              key={desk}
              type="button"
              className="dk-desk"
              data-kind={kind}
              disabled={!isFree}
              aria-pressed={isFree ? desk === chosen : undefined}
              aria-label={fill(person ? t.desk.person : isFree ? t.desk.free : t.desk.taken, {
                desk,
                name: person?.name ?? "",
              })}
              onClick={() => onChoose(desk)}
            >
              {face}
            </button>
          );
        })}
      </div>
    </div>
  );
}
