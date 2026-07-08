"use client";

import { useQuery } from "@tanstack/react-query";

import { getTaskAttachments } from "../services/get-task-attachments";

export function useTaskAttachments(taskId: string) {
  return useQuery({
    queryKey: ["tasks", taskId, "attachments"],

    queryFn: () => getTaskAttachments(taskId),

    enabled: !!taskId,
  });
}
