import type { TimelineEvent } from "../types/timeline.type";

export function getEventColor(event: TimelineEvent): string {
  switch (event.type) {
    case "PROJECT":
      return "bg-blue-500";

    case "MILESTONE":
      return "bg-amber-500";

    case "TASK":
      return "bg-emerald-500";

    default:
      return "bg-slate-500";
  }
}
