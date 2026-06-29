import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteDepartment } from "../services/delete-department";
import { departmentKeys } from "../services/query-keys";
export function useDeleteDepartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteDepartment,

    onSuccess: (_, id) => {
      // Refresh all department lists
      queryClient.invalidateQueries({
        queryKey: departmentKeys.lists(),
      });

      // Remove cached department detail
      queryClient.removeQueries({
        queryKey: departmentKeys.detail(id),
      });
    },
  });
}