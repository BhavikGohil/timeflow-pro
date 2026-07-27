"use client";

import { useQuery } from "@tanstack/react-query";

import { getTodayEntries } from "../services/get-today-entries";

export function useTodayEntries() {
  return useQuery({
    queryKey: ["today-entries"],
    queryFn: getTodayEntries,
    staleTime: 60 * 1000,
  });
}
