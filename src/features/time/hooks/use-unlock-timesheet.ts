"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { unlockTimesheet } from "../services/unlock-timesheet";

export function useUnlockTimesheet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: unlockTimesheet,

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
