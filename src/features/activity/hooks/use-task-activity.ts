"use client";

import { useQuery } from "@tanstack/react-query";

import { getTaskActivity } from "../services/get-task-activity";

export function useTaskActivity(taskId: string) {
  return useQuery({
    queryKey: ["task-activity", taskId],
    queryFn: () => getTaskActivity({ taskId }),
    enabled: !!taskId,
    staleTime: 1000 * 60,
  });
}
