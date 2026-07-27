"use client";

import { useQuery } from "@tanstack/react-query";

import { getWeekSummary } from "../services/get-week-summary";

interface Props {
  userId: string;
}

export function useWeekSummary({ userId }: Props) {
  return useQuery({
    queryKey: ["week-summary", userId],
    queryFn: () =>
      getWeekSummary({
        userId,
      }),
  });
}
