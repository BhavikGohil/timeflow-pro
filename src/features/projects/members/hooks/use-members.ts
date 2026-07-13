import { useQuery } from "@tanstack/react-query";

import { getMembers } from "../services/get-members";
import { memberKeys } from "../services/query-keys";

export function useMembers(projectId: string) {
  return useQuery({
    queryKey: memberKeys.list(projectId),

    queryFn: () => getMembers(projectId),

    enabled: !!projectId,
  });
}
