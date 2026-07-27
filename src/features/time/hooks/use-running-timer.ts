"use client";

import { useQuery } from "@tanstack/react-query";

import { getRunningTimer } from "../services/get-running-timer";

export function useRunningTimer(userId: string) {
  return useQuery({
    queryKey: ["running-timer", userId],

    queryFn: () => getRunningTimer(),

    enabled: !!userId,

    refetchInterval: 1000,
    staleTime: 0,
    gcTime: 0,

    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}