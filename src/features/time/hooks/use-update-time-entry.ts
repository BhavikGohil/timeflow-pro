"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateTimeEntry } from "../services/update-time-entry";

export function useUpdateTimeEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTimeEntry,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["time-entries"],
      });

      queryClient.invalidateQueries({
        queryKey: ["time-summary"],
      });

      queryClient.invalidateQueries({
        queryKey: ["active-timer"],
      });
    },
  });
}
