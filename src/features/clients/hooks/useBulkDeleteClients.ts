import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { BulkDeleteClientRequest } from "../types/client";

import { bulkDeleteClients } from "../services/bulk-delete-clients";
import { clientKeys } from "../services/query-keys";

export function useBulkDeleteClients() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (
      data: BulkDeleteClientRequest,
    ) => bulkDeleteClients(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: clientKeys.lists(),
      });

      queryClient.removeQueries({
        queryKey: clientKeys.details(),
      });
    },
  });
}