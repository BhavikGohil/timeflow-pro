"use client";

import { useQuery } from "@tanstack/react-query";

import type { ProjectBoardResponse } from "../types/project-board";

export function useProjectBoard(projectId: string) {
  return useQuery<ProjectBoardResponse>({
    queryKey: ["project-board", projectId],

    queryFn: async () => {
      const response = await fetch(`/api/projects/${projectId}/board`);

      if (!response.ok) {
        throw new Error("Failed to load project board");
      }

      return response.json();
    },
  });
}
