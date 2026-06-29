import { useQuery } from "@tanstack/react-query";
import { getDepartments } from "../services/get-departments";

export function useDepartments() {
  return useQuery({
    queryKey: ["departments", "select"],
    queryFn: getDepartments,
  });
}