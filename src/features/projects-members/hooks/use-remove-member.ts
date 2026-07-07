import { useMutation, useQueryClient } from "@tanstack/react-query";

import { removeMember } from "../services/remove-member";
import { memberKeys } from "../services/query-keys";

interface Variables {
  projectId: string;

  memberId: string;
}

export function useRemoveMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ projectId, memberId }: Variables) =>
      removeMember(projectId, memberId),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: memberKeys.list(variables.projectId),
      });
    },
  });
}
