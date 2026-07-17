"use client";

import { useQuery } from "@tanstack/react-query";

import { getTaskActivity } from "../services/get-task-activity";

export function useTaskActivity(projectId: string, taskId: string) {
  return useQuery({
    queryKey: ["projects", projectId, "tasks", taskId, "activity"],

    queryFn: () => getTaskActivity(projectId, taskId),

    enabled: Boolean(projectId) && Boolean(taskId),
  });
}
