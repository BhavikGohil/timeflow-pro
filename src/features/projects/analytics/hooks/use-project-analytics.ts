import { useQuery } from "@tanstack/react-query";

import { getProjectAnalytics } from "../services/get-project-analytics";

export function useProjectAnalytics() {
  return useQuery({
    queryKey: ["project-analytics"],
    queryFn: getProjectAnalytics,
  });
}
