"use client";

import { useState } from "react";

import type { TimelineFilters } from "../types/timeline-filter.type";

export function useTimelineFilters() {
  const [filters, setFilters] =
    useState<TimelineFilters>({
      search: "",

      projectId: null,

      assignedToId: null,

      status: "ALL",

      priority: "ALL",

      showMilestonesOnly: false,

      showCompleted: true,

      dateFrom: null,

      dateTo: null,
    });

  return {
    filters,
    setFilters,
  };
}