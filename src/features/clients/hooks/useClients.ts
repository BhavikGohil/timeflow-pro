import { useQuery } from "@tanstack/react-query";

import { getClients } from "../services/get-clients";
import { clientKeys } from "../services/query-keys";

import type { GetClientsParams } from "../types/client";

export function useClients(
  params?: GetClientsParams,
) {
  return useQuery({
    queryKey: clientKeys.list(params),

    queryFn: () => getClients(params),
  });
}