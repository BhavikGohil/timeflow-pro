import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProject } from "../services/create-project";
import { projectKeys } from "../services/query-keys";


export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProject,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectKeys.lists(),
      });
    },
  });
}
