"use client";

import { useQuery } from "@tanstack/react-query";

import type { ProjectOverviewResponse } from "../types/project-overview";

export function useProjectOverview(projectId: string) {
  return useQuery<ProjectOverviewResponse>({
    queryKey: ["project-overview", projectId],

    queryFn: async () => {
      const response = await fetch(`/api/projects/${projectId}/overview`);

      if (!response.ok) {
        throw new Error("Failed to load overview");
      }

      return response.json();
    },
  });
}
