"use client";

import { useQuery } from "@tanstack/react-query";

import { getTimeSummary } from "../services/get-time-summary";

interface Props {
  userId: string;
}

export function useTimeSummary({ userId }: Props) {
  return useQuery({
    queryKey: ["time-summary", userId],
    queryFn: () =>
      getTimeSummary({
        userId,
      }),
    staleTime: 60 * 1000,
  });
}
