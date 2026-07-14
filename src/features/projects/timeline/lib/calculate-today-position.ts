import type { TimelineZoom } from "../types/timeline-zoom.type";

export function calculateTodayPosition(
  startDate: Date,
  zoom: TimelineZoom,
): number {
  const today = new Date();

  const milliseconds = today.getTime() - startDate.getTime();

  const days = milliseconds / (1000 * 60 * 60 * 24);

  switch (zoom) {
    case "DAY":
      return days * 80;

    case "WEEK":
      return (days / 7) * 120;

    case "MONTH":
      return (days / 30) * 180;

    case "QUARTER":
      return (days / 90) * 260;

    case "YEAR":
      return (days / 365) * 340;

    default:
      return 0;
  }
}
