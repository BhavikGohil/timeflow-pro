"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteTaskAttachment } from "../services/delete-task-attachment";

interface Variables {
  attachmentId: string;
  taskId: string;
}

export function useDeleteTaskAttachment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, attachmentId }: Variables) =>
      deleteTaskAttachment({
        taskId,
        attachmentId,
      }),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["tasks", variables.taskId, "attachments"],
      });

      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },
  });
}
