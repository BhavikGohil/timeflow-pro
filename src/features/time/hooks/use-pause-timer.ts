"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { pauseTimer } from "../services/pause-timer";

export function usePauseTimer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: pauseTimer,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["active-timer"],
      });
    },
  });
}
