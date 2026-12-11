"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteTimeEntry } from "../services/delete-time-entry";

export function useDeleteTimeEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["delete-time-entry"],
    mutationFn: deleteTimeEntry,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["time-entries"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["time-summary"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["today-summary"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["week-summary"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["monthly-timesheet"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["pending-approvals"],
        }),
      ]);
    },
  });
}
