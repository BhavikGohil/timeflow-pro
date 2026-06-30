"use client";

import { useQuery } from "@tanstack/react-query";

import { getLoginHistory } from "../services/get-login-history";
import { userKeys } from "../services/query-keys";

export function useLoginHistory(userId: string) {
  return useQuery({
    queryKey: userKeys.loginHistory(userId),
    queryFn: () => getLoginHistory(userId),
    enabled: !!userId,
  });
}