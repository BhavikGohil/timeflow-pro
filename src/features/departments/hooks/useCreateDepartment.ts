import { useMutation, useQueryClient } from "@tanstack/react-query";
import { departmentKeys } from "../services/query-keys";
import { createDepartment } from "../services/create-department";

export function useCreateDepartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createDepartment,

    onSuccess: (department) => {
      // Refresh department lists
      queryClient.invalidateQueries({
        queryKey: departmentKeys.lists(),
      });

      // Cache newly created department
      queryClient.setQueryData(
        departmentKeys.detail(department.id),
        department,
      );
    },
  });
}