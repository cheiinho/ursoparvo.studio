import { mockClass } from "@/components/mock/frame";
import { dataset } from "@/content/intraday/dataset";
import { currentOf, periodSpan } from "@/content/intraday/derive";
import type { IntradayContent } from "@/content/intraday/types";
import ForecastChart from "./ForecastChart";

/** The whole case in one picture: the plan, the day pulling away, the new plan. */
export default function DayChart({ content }: { content: IntradayContent }) {
  const { chart, opening } = content;
  const { quarters, affected } = dataset;

  return (
    <figure className="case-picture ix-day">
      <div className={`intraday-ui ix-day__chart ${mockClass("intraday")}`}>
        <ForecastChart
          axis={quarters.map((quarter) => quarter.time)}
          series={[
            {
              id: "previous",
              label: chart.previous,
              style: "dashed",
              points: quarters.map(({ time, previous }) => ({ time, value: previous })),
            },
            {
              id: "current",
              label: chart.newForecast,
              style: "solid",
              weight: "strong",
              area: true,
              points: quarters.map((quarter) => ({
                time: quarter.time,
                value: currentOf(quarter),
              })),
            },
            {
              id: "actual",
              label: chart.actual,
              style: "solid",
              points: quarters.map(({ time, actual }) => ({ time, value: actual })),
            },
          ]}
          band={{
            ...affected,
            label: periodSpan(affected.start, affected.end, content.ui.to),
          }}
          yLabel={chart.contacts}
          region={content.decisionThree.chartRegion}
        />
      </div>
      <figcaption className="type-nota text-secondary">
        <p>{opening.pictureAlt}</p>
        <p>{opening.disclosure}</p>
      </figcaption>
    </figure>
  );
}
