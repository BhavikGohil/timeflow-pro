"use client";

import { useQuery } from "@tanstack/react-query";

import { getComments } from "../services/get-comments";

export function useTaskComments(taskId: string) {
  return useQuery({
    queryKey: ["tasks", taskId, "comments"],

    queryFn: () => getComments(taskId),

    enabled: !!taskId,
  });
}
