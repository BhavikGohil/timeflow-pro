import { useQuery } from "@tanstack/react-query";

import { getRecentActivities } from "../services/get-recent-activities";

export function useRecentActivities() {
  return useQuery({
    queryKey: ["recent-activities"],

    queryFn: getRecentActivities,

    staleTime: 1000 * 60 * 5,
  });
}
