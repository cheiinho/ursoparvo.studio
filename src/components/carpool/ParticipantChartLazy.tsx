"use client";

import dynamic from "next/dynamic";

/** The chart draws with d3 in the browser, so it loads on the client only. */
const ParticipantChartLazy = dynamic(() => import("@/components/carpool/ParticipantChart"), {
  ssr: false,
  loading: () => <div className="cp-chart cp-chart--loading" aria-hidden="true" />,
});

export default ParticipantChartLazy;
