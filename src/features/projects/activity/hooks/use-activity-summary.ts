"use client";

import { useQuery } from "@tanstack/react-query";

import { getActivitySummary } from "../services/get-activity-summary";

export function useActivitySummary() {
  return useQuery({
    queryKey: ["activity-summary"],

    queryFn: getActivitySummary,
  });
}
