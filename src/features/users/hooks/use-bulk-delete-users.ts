"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { bulkDeleteUsers } from "../services/bulk-delete-users";

export function useBulkDeleteUsers() {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: bulkDeleteUsers,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
}