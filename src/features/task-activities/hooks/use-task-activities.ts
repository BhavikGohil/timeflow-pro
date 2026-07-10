import { useQuery } from "@tanstack/react-query";

import { getTaskActivities } from "../services/get-task-activities";

interface Props {
  projectId: string;
  taskId: string;
}

export function useTaskActivities({ projectId, taskId }: Props) {
  return useQuery({
    queryKey: ["task-activities", projectId, taskId],

    queryFn: () => getTaskActivities(projectId, taskId),

    enabled: Boolean(projectId && taskId),
  });
}
