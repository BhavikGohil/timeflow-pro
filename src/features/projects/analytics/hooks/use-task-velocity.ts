import { useQuery } from "@tanstack/react-query";

import { getTaskVelocity } from "../services/get-task-velocity";

export function useTaskVelocity() {
  return useQuery({
    queryKey: ["task-velocity"],
    queryFn: getTaskVelocity,
  });
}
