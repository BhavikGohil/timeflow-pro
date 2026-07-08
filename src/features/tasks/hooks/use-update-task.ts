"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateTask } from "../services/update-task";

import type { TaskFormData } from "../schemas/task-schema";

interface Props {
  projectId: string;
}

export function useUpdateTask({ projectId }: Props) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, data }: { taskId: string; data: TaskFormData }) =>
      updateTask({
        projectId,
        taskId,
        data,
      }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["projects", projectId, "tasks"],
      });
    },
  });
}
