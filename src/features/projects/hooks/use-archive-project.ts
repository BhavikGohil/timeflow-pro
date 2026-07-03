import { useMutation, useQueryClient } from "@tanstack/react-query";
import { archiveProject } from "../services/archive-project";
import { projectKeys } from "../services/query-keys";
export function useArchiveProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: archiveProject,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectKeys.all,
      });
    },
  });
}
