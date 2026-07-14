import type { TimelineFilters } from "../types/timeline-filter.type";

export function resetTimelineFilters(): TimelineFilters {
  return {
    search: "",

    projectId: null,

    assignedToId: null,

    status: "ALL",

    priority: "ALL",

    showMilestonesOnly: false,

    showCompleted: true,

    dateFrom: null,

    dateTo: null,
  };
}
