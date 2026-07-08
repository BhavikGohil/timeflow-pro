"use client";

import { useQuery } from "@tanstack/react-query";

import { getTaskComments } from "../services/get-task-comments";

export function useTaskComments(taskId: string) {
  return useQuery({
    queryKey: ["tasks", taskId, "comments"],

    queryFn: () => getTaskComments(taskId),

    enabled: !!taskId,
  });
}
