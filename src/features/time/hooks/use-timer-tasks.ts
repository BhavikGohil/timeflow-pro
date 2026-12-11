"use client";

import { useQuery } from "@tanstack/react-query";

import { getTimerTasks } from "../services/get-timer-tasks";

export function useTimerTasks(projectId: string) {
  return useQuery({
    queryKey: ["timer-tasks", projectId],

    queryFn: () => getTimerTasks(projectId),

    enabled: !!projectId,
  });
}
