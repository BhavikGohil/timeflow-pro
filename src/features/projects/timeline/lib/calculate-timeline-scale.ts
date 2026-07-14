import type { TimelineZoom } from "../types/timeline-zoom.type";

export function calculateTimelineScale(zoom: TimelineZoom): number {
  switch (zoom) {
    case "DAY":
      return 1;

    case "WEEK":
      return 7;

    case "MONTH":
      return 30;

    case "QUARTER":
      return 90;

    case "YEAR":
      return 365;

    default:
      return 30;
  }
}
