"use client";

import { useQuery } from "@tanstack/react-query";

import { getTimesheetApprovalHistory } from "../services/get-timesheet-approval-history";

interface Props {
  id: string;
}

export function useTimesheetApprovalHistory({ id }: Props) {
  return useQuery({
    queryKey: ["timesheet-approval-history", id],

    queryFn: () => getTimesheetApprovalHistory(id),

    enabled: Boolean(id),

    staleTime: 60 * 1000,
  });
}
