"use client";

import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../services/get-users";
import type { UserFilters } from "../types/user-filter.type";
import { userKeys } from "../services/query-keys";

export function useUsers(
  params: UserFilters,
) {
  return useQuery({
    queryKey: userKeys.list(params),

    queryFn: () =>
      getUsers(params),
  });
}