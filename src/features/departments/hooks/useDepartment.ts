import { useQuery } from "@tanstack/react-query";



import type { DepartmentDetails } from "../types/department";
import { departmentKeys } from "../services/query-keys";
import { getDepartment } from "../services/get-department";

export function useDepartment(id?: string) {
  return useQuery<DepartmentDetails>({
    queryKey: departmentKeys.detail(id ?? ""),

    queryFn: () => getDepartment(id!),

    enabled: !!id,

    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}