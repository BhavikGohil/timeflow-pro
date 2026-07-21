"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateComment } from "../services/update-comment";

export function useUpdateComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateComment,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });

      queryClient.invalidateQueries({
        queryKey: ["task-activity"],
      });
    },
  });
}
