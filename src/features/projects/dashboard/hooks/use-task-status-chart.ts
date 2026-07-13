import { useQuery } from "@tanstack/react-query";

import { getTaskStatusChart } from "../services/get-task-status-chart";

export function useTaskStatusChart() {
  return useQuery({
    queryKey: ["task-status-chart"],

    queryFn: getTaskStatusChart,

    staleTime: 1000 * 60 * 5,
  });
}