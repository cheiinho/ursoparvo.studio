import MockGuide from "@/components/case/MockGuide";
import Rich from "@/components/case/Rich";
import { mockClass } from "@/components/mock/frame";

/** A screen of the product: how to try it, what kind of evidence it is, the screen. */
export default function Figure({
  guide,
  label,
  caption,
  children,
}: {
  guide?: { title: string; steps: readonly string[] };
  label: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="dk-figure">
      {guide ? <MockGuide {...guide} /> : null}
      <span className="evidence-tag">
        <Rich text={label} />
      </span>
      <div className={`dk-stage ${mockClass("desks")}`}>{children}</div>
      <figcaption className="type-nota text-secondary">{caption}</figcaption>
    </figure>
  );
}
