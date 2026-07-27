"use client";

import { useQuery } from "@tanstack/react-query";

import { getPendingTimesheets } from "../../../server/services/time/get-pending-timesheets";

export function usePendingTimesheets() {
  return useQuery({
    queryKey: ["pending-timesheets"],
    queryFn: getPendingTimesheets,
  });
}