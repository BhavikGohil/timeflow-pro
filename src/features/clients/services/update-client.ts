import { api } from "@/lib/api";

import type {
  ClientDetails,
  UpdateClientRequest,
} from "../types/client";

import type { ApiResponse } from "@/types/api-response";

export async function updateClient(
  id: string,
  data: UpdateClientRequest,
) {
  const response = await api.patch<
    ApiResponse<ClientDetails>
  >(`/clients/${id}`, data);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}