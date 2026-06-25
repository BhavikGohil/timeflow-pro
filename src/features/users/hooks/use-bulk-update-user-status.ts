"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { bulkUpdateUserStatus } from "../services/bulk-update-user-status";

export function useBulkUpdateUserStatus() {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn:
      bulkUpdateUserStatus,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
}