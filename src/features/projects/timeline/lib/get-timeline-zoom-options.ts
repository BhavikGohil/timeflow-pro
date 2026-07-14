import type { TimelineZoomOption } from "../types/timeline-zoom.type";

export const timelineZoomOptions: TimelineZoomOption[] = [
  {
    value: "DAY",
    label: "Day",
    columnWidth: 80,
  },
  {
    value: "WEEK",
    label: "Week",
    columnWidth: 120,
  },
  {
    value: "MONTH",
    label: "Month",
    columnWidth: 180,
  },
  {
    value: "QUARTER",
    label: "Quarter",
    columnWidth: 260,
  },
  {
    value: "YEAR",
    label: "Year",
    columnWidth: 340,
  },
];
