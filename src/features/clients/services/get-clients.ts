import { api } from "@/lib/api";

import type {
  ClientListResponse,
  GetClientsParams,
} from "../types/client";

import type { ApiResponse } from "@/types/api-response";

export async function getClients(
  params?: GetClientsParams,
) {
  const response = await api.get<
    ApiResponse<ClientListResponse>
  >("/clients", {
    params,
  });

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}