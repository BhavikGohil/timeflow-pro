import type { TimelineEvent } from "../types/timeline.type";

export interface TimelineGroup {
  date: string;
  events: TimelineEvent[];
}

export function groupTimelineEvents(events: TimelineEvent[]): TimelineGroup[] {
  const groups = new Map<string, TimelineEvent[]>();

  for (const event of events) {
    const key = event.startDate;

    const existing = groups.get(key);

    if (existing) {
      existing.push(event);
    } else {
      groups.set(key, [event]);
    }
  }

  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, events]) => ({
      date,
      events,
    }));
}
