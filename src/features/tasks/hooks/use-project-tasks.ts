import { useQuery } from "@tanstack/react-query";
import { getProjectTasks } from "../services/get-project-tasks";

export function useProjectTasks(projectId: string) {
  return useQuery({
    queryKey: ["projects", projectId, "tasks"],

    queryFn: () =>
      getProjectTasks({
        projectId,
      }),
  });
}
