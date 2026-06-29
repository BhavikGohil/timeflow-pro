import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { UpdateDepartmentRequest } from "../types/department";
import { departmentKeys } from "../services/query-keys";
import { updateDepartment } from "../services/update-department";

interface UpdateDepartmentMutationVariables {
  id: string;
  data: UpdateDepartmentRequest;
}

export function useUpdateDepartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: UpdateDepartmentMutationVariables) =>
      updateDepartment(id, data),

    onSuccess: (department) => {
      // Refresh all department lists
      queryClient.invalidateQueries({
        queryKey: departmentKeys.lists(),
      });

      // Update cached department details
      queryClient.setQueryData(
        departmentKeys.detail(department.id),
        department,
      );
    },
  });
}