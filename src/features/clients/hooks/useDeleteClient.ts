import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteClient } from "../services/delete-client";
import { clientKeys } from "../services/query-keys";

export function useDeleteClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteClient,

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: clientKeys.lists(),
      });

      queryClient.removeQueries({
        queryKey: clientKeys.detail(id),
      });
    },
  });
}
