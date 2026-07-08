"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createTaskChecklist } from "../services/create-task-checklist";

export function useCreateTaskChecklist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTaskChecklist,

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["tasks", variables.taskId, "checklists"],
      });
    },
  });
}
