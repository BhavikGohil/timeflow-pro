import { useMutation, useQueryClient } from "@tanstack/react-query";
import { restoreProject } from "../services/restore-project";
import { projectKeys } from "../services/query-keys";

export function useRestoreProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: restoreProject,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectKeys.all,
      });
    },
  });
}
