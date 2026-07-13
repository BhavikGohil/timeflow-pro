import { useQuery } from "@tanstack/react-query";

import { getUpcomingDeadlines } from "../services/get-upcoming-deadlines";

export function useUpcomingDeadlines() {
  return useQuery({
    queryKey: ["upcoming-deadlines"],

    queryFn: getUpcomingDeadlines,

    staleTime: 1000 * 60 * 5,
  });
}
