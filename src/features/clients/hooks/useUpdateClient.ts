import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { UpdateClientRequest } from "../types/client";

import { clientKeys } from "../services/query-keys";
import { updateClient } from "../services/update-client";

interface UpdateClientMutationVariables {
  id: string;
  data: UpdateClientRequest;
}

export function useUpdateClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: UpdateClientMutationVariables) =>
      updateClient(id, data),

    onSuccess: (client) => {
      // Refresh all client lists
      queryClient.invalidateQueries({
        queryKey: clientKeys.lists(),
      });

      // Update cached client details
      queryClient.setQueryData(
        clientKeys.detail(client.id),
        client,
      );
    },
  });
}