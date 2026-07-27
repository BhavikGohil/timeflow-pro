"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { rejectTimesheet } from "../services/reject-timesheet";

export function useRejectTimesheet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: rejectTimesheet,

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
