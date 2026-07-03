import { useQuery } from "@tanstack/react-query";
import type { GetProjectsParams } from "../types/project.type";
import { projectKeys } from "../services/query-keys";
import { getProjects } from "../services/get-projects";

export function useProjects(params?: GetProjectsParams) {
  return useQuery({
    queryKey: projectKeys.list(params),

    queryFn: () => getProjects(params),
  });
}
