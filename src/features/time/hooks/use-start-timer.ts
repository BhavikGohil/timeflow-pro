"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { startTimer } from "../services/start-timer";

export function useStartTimer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: startTimer,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["active-timer"],
      });

      queryClient.invalidateQueries({
        queryKey: ["time-entries"],
      });
    },
  });
}
