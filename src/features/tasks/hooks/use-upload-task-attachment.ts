"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { uploadTaskAttachment } from "../services/upload-task-attachment";

export function useUploadTaskAttachment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadTaskAttachment,

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["projects", variables.taskId],
      });

      queryClient.invalidateQueries({
        queryKey: ["tasks", variables.taskId, "attachments"],
      });
    },
  });
}
