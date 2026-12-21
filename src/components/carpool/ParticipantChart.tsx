"use client";

import "@carbon/charts-react/styles.css";
import {
  Alignments,
  ChartTheme,
  GroupedBarChart,
  ScaleTypes,
  type BarChartOptions,
} from "@carbon/charts-react";
import { useSyncExternalStore } from "react";
import { isDarkNow, subscribeTheme } from "@/lib/theme";

export type ParticipantRow = {
  id: string;
  bookings: number | null;
  cancellations: number;
};

type Props = {
  rows: ParticipantRow[];
  prefix: string;
  bookingsLabel: string;
  cancellationsLabel: string;
  axisLabel: string;
  title: string;
};

/* Validated with the dataviz palette check: both pairs pass CVD and contrast */
const COLORS = {
  light: { bookings: "#1c69d4", cancellations: "#da1e28" },
  dark: { bookings: "#4589ff", cancellations: "#fa4d56" },
} as const;

/** Bookings and cancellations per interviewee, from the interview notes. */
export default function ParticipantChart({
  rows,
  prefix,
  bookingsLabel,
  cancellationsLabel,
  axisLabel,
  title,
}: Props) {
  const dark = useSyncExternalStore(subscribeTheme, isDarkNow, () => false);
  const palette = dark ? COLORS.dark : COLORS.light;

  const data = rows.flatMap((row) => {
    const key = `${prefix} ${row.id}`;
    const points = [{ group: cancellationsLabel, key, value: row.cancellations }];
    if (row.bookings !== null) points.unshift({ group: bookingsLabel, key, value: row.bookings });
    return points;
  });

  const options: BarChartOptions = {
    theme: dark ? ChartTheme.G100 : ChartTheme.G10,
    height: "320px",
    animations: true,
    axes: {
      left: { mapsTo: "value", title: axisLabel },
      bottom: { mapsTo: "key", scaleType: ScaleTypes.LABELS },
    },
    color: {
      scale: {
        [bookingsLabel]: palette.bookings,
        [cancellationsLabel]: palette.cancellations,
      },
    },
    legend: { alignment: Alignments.CENTER },
    toolbar: { enabled: false },
    accessibility: { svgAriaLabel: title },
  };

  return (
    <div className="cp-chart">
      <GroupedBarChart data={data} options={options} />
    </div>
  );
}
