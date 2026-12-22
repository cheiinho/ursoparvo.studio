import { COMPONENTS, type System } from "@/content/gallery/scale";
import { COMPOSITIONS } from "@/content/gallery/layout";
import type { GalleryContent } from "@/content/gallery/types";
import CompositionMap from "./CompositionMap";

/** The components that were counted, and the one drawn to stand for all of them. */
export default function Unification({
  content: c,
  names,
}: {
  content: GalleryContent["unify"];
  names: GalleryContent["problem"]["components"]["names"];
}) {
  return (
    <div className="gg-unify">
      <div className="gg-unify__before">
        <p className="case-figure">{c.before.value}</p>
        <p>{c.before.label}</p>
        <ul>
          {(Object.keys(COMPONENTS) as System[]).flatMap((system) =>
            COMPONENTS[system].map((component) => <li key={component}>{names[component]}</li>),
          )}
        </ul>
      </div>
      <div className="gg-unify__after">
        <p className="case-figure">{c.after.value}</p>
        <p>{c.after.label}</p>
        <CompositionMap slots={COMPOSITIONS[6]} />
        <ul>
          {c.after.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
