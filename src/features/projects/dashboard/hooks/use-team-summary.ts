import { useQuery } from "@tanstack/react-query";
import { getTeamSummary } from "../services/get-team-summary";

export function useTeamSummary() {
  return useQuery({
    queryKey: ["team-summary"],

    queryFn: getTeamSummary,

    staleTime: 1000 * 60 * 5,
  });
}
