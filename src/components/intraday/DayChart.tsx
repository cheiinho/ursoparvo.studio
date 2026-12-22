import { mockClass } from "@/components/mock/frame";
import type { IntradayContent } from "@/content/intraday/types";
import DaySheet from "./DaySheet";

/** The whole case in one picture: the plan, the day spilling over it, the new afternoon. */
export default function DayChart({ content }: { content: IntradayContent }) {
  return (
    <figure className="case-wide ix-day">
      <div className={`intraday-ui ds-picture ${mockClass("intraday")}`}>
        <DaySheet content={content} />
      </div>
      <figcaption className="type-nota text-secondary">{content.cover.heroCaption}</figcaption>
    </figure>
  );
}
