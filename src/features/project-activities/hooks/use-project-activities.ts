import { useQuery } from "@tanstack/react-query";

import { getProjectActivities } from "../services/get-project-activities";

interface Props {
  projectId: string;
}

export function useProjectActivities({ projectId }: Props) {
  return useQuery({
    queryKey: ["project-activities", projectId],

    queryFn: () => getProjectActivities(projectId),

    enabled: !!projectId,
  });
}
