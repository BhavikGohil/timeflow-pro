"use client";

import { useQuery } from "@tanstack/react-query";

import { getTaskChecklists } from "../services/get-task-checklists";

export function useTaskChecklists(taskId: string) {
  return useQuery({
    queryKey: ["tasks", taskId, "checklists"],

    queryFn: () => getTaskChecklists(taskId),

    enabled: !!taskId,
  });
}
