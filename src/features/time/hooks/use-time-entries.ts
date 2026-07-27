"use client";

import { useQuery } from "@tanstack/react-query";

import { getTimeEntries } from "../services/get-time-entries";

interface Props {
  page?: number;
  limit?: number;
}

export function useTimeEntries({ page = 1, limit = 10 }: Props) {
  return useQuery({
    queryKey: ["time-entries", page, limit],
    queryFn: () =>
      getTimeEntries({
        page,
        limit,
      }),
  });
}
