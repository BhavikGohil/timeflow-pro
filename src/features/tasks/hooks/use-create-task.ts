"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createTask } from "../services/create-task";
import type { TaskFormData } from "../schemas/task-schema";

interface Props {
  projectId: string;
  data: TaskFormData;
}

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (variables: Props) => createTask(variables),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["projects", variables.projectId, "tasks"],
      });
    },
  });
}