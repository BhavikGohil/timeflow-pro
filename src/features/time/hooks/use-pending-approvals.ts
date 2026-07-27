"use client";

import { useQuery } from "@tanstack/react-query";

import { getPendingApprovals } from "../services/get-pending-approvals";

export function usePendingApprovals() {
  return useQuery({
    queryKey: ["pending-timesheets"],
    queryFn: getPendingApprovals,
  });
}
