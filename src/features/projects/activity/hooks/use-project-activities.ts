import { useQuery } from "@tanstack/react-query";

import { getProjectActivities } from "../services/get-project-activities";

export function useProjectActivities() {
  return useQuery({
    queryKey: ["project-activities"],

    queryFn: getProjectActivities,

    staleTime: 1000 * 60 * 5,
  });
}
