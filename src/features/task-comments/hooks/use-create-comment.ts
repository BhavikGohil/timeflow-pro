"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createComment } from "../services/create-comment";

export function useCreateComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createComment,

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["tasks", variables.taskId, "comments"],
      });
    },
  });
}
