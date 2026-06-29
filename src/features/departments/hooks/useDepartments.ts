import { useQuery } from "@tanstack/react-query";

import { getDepartments } from "../services/get-departments";
import { departmentKeys } from "../services/query-keys";

import type { GetDepartmentsParams } from "../types/department";

export function useDepartments(
  params?: GetDepartmentsParams,
) {
  return useQuery({
    queryKey: departmentKeys.list(params),

    queryFn: () => getDepartments(params),
  });
}