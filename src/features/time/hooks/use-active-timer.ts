"use client";

import { useQuery } from "@tanstack/react-query";

import { getActiveTimer } from "../services/get-active-timer";

export function useActiveTimer() {
  return useQuery({
    queryKey: ["active-timer"],
    queryFn: getActiveTimer,

    refetchInterval: 1000,
    staleTime: 0,
    gcTime: 0,

    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}
