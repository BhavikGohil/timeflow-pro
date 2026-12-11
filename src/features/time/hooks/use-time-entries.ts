"use client";

import { useQuery } from "@tanstack/react-query";

import { getTimeEntries } from "../services/get-time-entries";

export interface TimeEntriesParams {
  page?: number;
  limit?: number;
  userId?: string;
}

export function useTimeEntries({ page = 1, limit = 10 }: TimeEntriesParams) {
  return useQuery({
    queryKey: ["time-entries", page, limit],
    queryFn: () =>
      getTimeEntries({
        page,
        limit,
      }),
  });
}
