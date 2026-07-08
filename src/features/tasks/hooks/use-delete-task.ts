"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteTask } from "../services/delete-task";

interface Props {
  projectId: string;
}

export function useDeleteTask({ projectId }: Props) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: string) =>
      deleteTask({
        projectId,
        taskId,
      }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["projects", projectId, "tasks"],
      });
    },
  });
}
