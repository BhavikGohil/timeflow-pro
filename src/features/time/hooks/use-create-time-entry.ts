"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createTimeEntry } from "../services/create-time-entry";

export function useCreateTimeEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTimeEntry,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["time-entries"],
      });

      queryClient.invalidateQueries({
        queryKey: ["time-summary"],
      });

      queryClient.invalidateQueries({
        queryKey: ["recent-entries"],
      });
    },
  });
}
