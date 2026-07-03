import { useQuery } from "@tanstack/react-query";
import { projectKeys } from "../services/query-keys";
import { getProject } from "../services/get-project";

export function useProject(id: string) {
  return useQuery({
    queryKey: projectKeys.detail(id),

    queryFn: () => getProject(id),

    enabled: !!id,
  });
}