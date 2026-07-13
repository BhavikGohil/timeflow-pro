import { useQuery } from "@tanstack/react-query";

import { getTimelineOverview } from "../services/get-timeline-overview";

export function useTimelineOverview() {
  return useQuery({
    queryKey: ["timeline-overview"],

    queryFn: getTimelineOverview,

    staleTime: 1000 * 60 * 5,
  });
}
