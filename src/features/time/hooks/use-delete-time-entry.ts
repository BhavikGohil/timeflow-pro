"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteTimeEntry } from "../services/delete-time-entry";

export function useDeleteTimeEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTimeEntry,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["time-entries"],
      });

      queryClient.invalidateQueries({
        queryKey: ["time-summary"],
      });
    },
  });
}
