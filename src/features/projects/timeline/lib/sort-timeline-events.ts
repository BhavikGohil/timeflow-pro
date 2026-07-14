import type { TimelineEvent } from "../types/timeline.type";

export function sortTimelineEvents(events: TimelineEvent[]): TimelineEvent[] {
  return [...events].sort((a, b) => a.startDate.localeCompare(b.startDate));
}
