"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteComment } from "../services/delete-comment";



interface Variables {
  commentId: string;
  taskId: string;
}

export function useDeleteComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId }: Variables) =>
      deleteComment({
        commentId,
      }),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["tasks", variables.taskId, "comments"],
      });

      queryClient.invalidateQueries({
        queryKey: ["task-activity"],
      });
    },
  });
}
