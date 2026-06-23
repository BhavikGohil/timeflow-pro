"use client";

import { useQuery } from "@tanstack/react-query";

import { getUser } from "../services/get-user";
import { userKeys } from "../services/query-keys";

export function useUser(
  id: string,
) {
  return useQuery({
    queryKey:
      userKeys.detail(id),

    queryFn: () =>
      getUser(id),

    enabled: !!id,
  });
}