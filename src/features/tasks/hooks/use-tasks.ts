"use client";

import { getProjectTasks } from "../services/get-project-tasks";
import { useQuery } from "@tanstack/react-query";

export function useTasks(projectId: string) {
  return useQuery({
    queryKey: ["projects", projectId, "tasks"],

    queryFn: () =>
      getProjectTasks({
        projectId,
      }),

    enabled: !!projectId,
  });
}
