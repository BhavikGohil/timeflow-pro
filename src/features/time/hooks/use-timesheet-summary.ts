"use client";

import { useQuery } from "@tanstack/react-query";

import { getTimesheetSummary } from "../services/get-timesheet-summary";

export function useTimesheetSummary() {
  return useQuery({
    queryKey: ["timesheet-summary"],
    queryFn: getTimesheetSummary,
  });
}
