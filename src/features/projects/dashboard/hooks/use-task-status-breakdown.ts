import { useQuery } from "@tanstack/react-query";
import { getTaskStatusBreakdown } from "../services/get-task-status-breakdown";

export function useTaskStatusBreakdown() {
  return useQuery({
    queryKey: ["task-status-breakdown"],

    queryFn: getTaskStatusBreakdown,

    staleTime: 1000 * 60 * 5,
  });
}