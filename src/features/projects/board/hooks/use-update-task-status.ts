"use client";

import { TaskStatus } from "@prisma/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { moveTaskBetweenColumns } from "../utils/move-task-between-columns";
import type { ProjectBoardResponse } from "../types/project-board";

interface UpdateTaskPayload {
  taskId: string;
  projectId: string;
  status: TaskStatus;
  displayOrder?: number;
}

export function useUpdateTaskStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: UpdateTaskPayload) => {
      const response = await fetch(`/api/tasks/${payload.taskId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: payload.status,
          displayOrder: payload.displayOrder,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to update task");
      }

      return response.json();
    },

    onMutate: async (variables) => {
      // await queryClient.cancelQueries({
      //   queryKey: ["project-board", variables.projectId],
      // });
      await Promise.all([
        queryClient.cancelQueries({
          queryKey: ["project-board", variables.projectId],
        }),

        queryClient.cancelQueries({
          queryKey: ["projects", variables.projectId, "tasks"],
        }),
      ]);

      const previousBoard = queryClient.getQueryData<ProjectBoardResponse>([
        "project-board",
        variables.projectId,
      ]);

      queryClient.setQueryData<ProjectBoardResponse>(
        ["project-board", variables.projectId],
        (oldBoard) => {
          if (!oldBoard) {
            return oldBoard;
          }

          return moveTaskBetweenColumns({
            board: oldBoard,
            taskId: variables.taskId,
            destinationStatus: variables.status,
            displayOrder: variables.displayOrder ?? 0,
          });
        },
      );

      return {
        previousBoard,
      };
    },

    onError: (_error, variables, context) => {
      if (context?.previousBoard) {
        queryClient.setQueryData(
          ["project-board", variables.projectId],
          context.previousBoard,
        );
      }
    },

    onSettled: async (_data, _error, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["project-board", variables.projectId],
        }),

        queryClient.invalidateQueries({
          queryKey: ["projects", variables.projectId, "tasks"],
        }),
      ]);
    },
  });
}
