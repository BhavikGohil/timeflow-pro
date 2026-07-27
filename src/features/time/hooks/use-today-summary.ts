"use client";

import { useQuery } from "@tanstack/react-query";

import { getTodaySummary } from "../services/get-today-summary";

interface Props {
  userId: string;
}

export function useTodaySummary({
  userId,
}: Props) {
  return useQuery({
    queryKey: ["today-summary", userId],
    queryFn: () =>
      getTodaySummary({
        userId,
      }),
  });
}