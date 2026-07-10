import { useQuery } from "@tanstack/react-query";

import { getProjectDashboard } from "../services/get-project-dashboard";

export function useProjectDashboard() {
  return useQuery({
    queryKey: ["project-dashboard"],

    queryFn: getProjectDashboard,

    staleTime: 1000 * 60 * 5,
  });
}