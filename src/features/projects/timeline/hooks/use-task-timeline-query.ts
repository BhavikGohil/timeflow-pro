"use client";

import { getTaskTimeline } from "@/server/services/projects/timeline/get-task-timeline";
import { useQuery } from "@tanstack/react-query";

export function useTaskTimelineQuery() {
  return useQuery({
    queryKey: ["task-timeline"],
    queryFn: getTaskTimeline,
  });
}
