"use client";

import { getTaskComments } from "@/features/task-comments/services/get-task-comments";
import { useQuery } from "@tanstack/react-query";

export function useTaskComments(taskId: string) {
  return useQuery({
    queryKey: ["tasks", taskId, "comments"],

    queryFn: () => getTaskComments(taskId),

    enabled: !!taskId,
  });
}
