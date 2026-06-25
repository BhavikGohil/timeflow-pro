"use client";

import { useMutation } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";

import { bulkUpdateStatus }
  from "../services/bulk-update-status";

export function useBulkUpdateStatus() {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: ({
      ids,
      status,
    }: {
      ids: string[];
      status:
        | "ACTIVE"
        | "INACTIVE";
    }) =>
      bulkUpdateStatus(
        ids,
        status,
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
}