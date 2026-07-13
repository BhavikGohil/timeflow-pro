import { useQuery } from "@tanstack/react-query";

import { getProjectProgressChart } from "../services/get-project-progress-chart";

export function useProjectProgressChart() {
  return useQuery({
    queryKey: ["project-progress-chart"],

    queryFn: getProjectProgressChart,

    staleTime: 1000 * 60 * 5,
  });
}
