"use client";

import { useQuery } from "@tanstack/react-query";

import { getTask } from "../services/get-task";

interface Props {
  projectId: string;
  taskId: string;
}

export function useTask({ projectId, taskId }: Props) {
  return useQuery({
    queryKey: ["projects", projectId, "tasks", taskId],

    queryFn: () =>
      getTask({
        projectId,
        taskId,
      }),

    enabled: Boolean(projectId && taskId),
  });
}
