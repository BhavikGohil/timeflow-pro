"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { stopTimer } from "../services/stop-timer";

export function useStopTimer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: stopTimer,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["active-timer"],
      });

      queryClient.invalidateQueries({
        queryKey: ["time-entries"],
      });

      queryClient.invalidateQueries({
        queryKey: ["time-summary"],
      });
    },
  });
}
