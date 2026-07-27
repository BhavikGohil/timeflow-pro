"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { bulkApproveTimesheets } from "../services/bulk-approve-timesheets";

export function useBulkApproveTimesheets() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: bulkApproveTimesheets,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["time-entries"],
      });

      queryClient.invalidateQueries({
        queryKey: ["monthly-timesheet"],
      });

      queryClient.invalidateQueries({
        queryKey: ["pending-timesheets"],
      });
    },
  });
}
