"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateTimeEntry } from "../services/update-time-entry";

export function useUpdateTimeEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTimeEntry,

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["time-entry", variables.id],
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
