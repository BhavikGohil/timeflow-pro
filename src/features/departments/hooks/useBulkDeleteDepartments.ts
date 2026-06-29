import { useMutation, useQueryClient } from "@tanstack/react-query";

import type {
  BulkDeleteDepartmentRequest,
} from "../types/department";
import { bulkDeleteDepartments } from "../services/bulk-delete-departments";
import { departmentKeys } from "../services/query-keys";

export function useBulkDeleteDepartments() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (
      data: BulkDeleteDepartmentRequest,
    ) => bulkDeleteDepartments(data),

    onSuccess: () => {
      // Refresh all department lists
      queryClient.invalidateQueries({
        queryKey: departmentKeys.lists(),
      });

      // Remove all cached department details
      queryClient.removeQueries({
        queryKey: departmentKeys.details(),
      });
    },
  });
}