import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ProjectFormData } from "../types/project.type";
import { updateProject } from "../services/update-project";
import { projectKeys } from "../services/query-keys";

interface UpdateProjectVariables {
  id: string;
  data: Partial<ProjectFormData>;
}

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: UpdateProjectVariables) =>
      updateProject(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: projectKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: projectKeys.detail(variables.id),
      });
    },
  });
}
