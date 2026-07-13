import { useMutation, useQueryClient } from "@tanstack/react-query";

import { addMember } from "../services/add-member";
import { memberKeys } from "../services/query-keys";

import type { MemberFormData } from "../types/member.type";

interface Variables {
  projectId: string;

  data: MemberFormData;
}

export function useAddMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ projectId, data }: Variables) => addMember(projectId, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: memberKeys.list(variables.projectId),
      });
    },
  });
}
