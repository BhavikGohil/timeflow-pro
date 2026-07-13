import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateAllocation } from "../services/update-allocation";
import { memberKeys } from "../services/query-keys";

interface Variables {
  projectId: string;

  memberId: string;

  allocationPercentage: number;
}

export function useUpdateAllocation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ projectId, memberId, allocationPercentage }: Variables) =>
      updateAllocation(projectId, memberId, allocationPercentage),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: memberKeys.list(variables.projectId),
      });
    },
  });
}
