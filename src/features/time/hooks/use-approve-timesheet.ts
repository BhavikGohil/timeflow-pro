"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { approveTimesheet } from "../services/approve-timesheet";

export function useApproveTimesheet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: approveTimesheet,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["time-entries"],
      });

      queryClient.invalidateQueries({
        queryKey: ["time-summary"],
      });

      queryClient.invalidateQueries({
        queryKey: ["monthly-timesheet"],
      });
    },
  });
}
