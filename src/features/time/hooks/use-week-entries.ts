"use client";

import { useQuery } from "@tanstack/react-query";

import { getWeekEntries } from "../services/get-week-entries";

export function useWeekEntries() {
  return useQuery({
    queryKey: ["week-entries"],
    queryFn: getWeekEntries,
    staleTime: 60 * 1000,
  });
}
