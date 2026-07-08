"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createTaskComment } from "../services/create-task-comment";

export function useCreateTaskComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTaskComment,

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["tasks", variables.taskId, "comments"],
      });
    },
  });
}
