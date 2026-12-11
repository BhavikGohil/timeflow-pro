"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { bulkRejectTimesheets } from "../services/bulk-reject-timesheets";

export function useBulkRejectTimesheets() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: bulkRejectTimesheets,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["pending-approvals"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["time-summary"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["time-entries"],
        }),
      ]);
    },
  });
}