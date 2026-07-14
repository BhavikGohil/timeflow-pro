import type { TimelineEvent } from "../types/timeline.type";
import type { TimelineFilters } from "../types/timeline-filter.type";

export function filterTimelineEvents(
  events: TimelineEvent[],
  filters: TimelineFilters,
): TimelineEvent[] {
  return events.filter((event) => {
    if (
      filters.search &&
      !event.title.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false;
    }

    if (filters.projectId && event.projectId !== filters.projectId) {
      return false;
    }

    if (filters.status !== "ALL" && event.status !== filters.status) {
      return false;
    }

    if (filters.showMilestonesOnly && !event.isMilestone) {
      return false;
    }

    if (!filters.showCompleted && event.status === "COMPLETED") {
      return false;
    }

    return true;
  });
}
