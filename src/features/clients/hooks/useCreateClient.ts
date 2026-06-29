import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createClient } from "../services/create-client";
import { clientKeys } from "../services/query-keys";

export function useCreateClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createClient,

    onSuccess: (client) => {
      queryClient.invalidateQueries({
        queryKey: clientKeys.lists(),
      });

      queryClient.setQueryData(
        clientKeys.detail(client.id),
        client,
      );
    },
  });
}