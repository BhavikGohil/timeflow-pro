import { useQuery } from "@tanstack/react-query";

import type { ClientDetails } from "../types/client";

import { clientKeys } from "../services/query-keys";
import { getClient } from "../services/get-client";

export function useClient(id?: string) {
  return useQuery<ClientDetails>({
    queryKey: clientKeys.detail(id ?? ""),

    queryFn: () => getClient(id!),

    enabled: !!id,

    staleTime: 1000 * 60 * 5,
  });
}