import { api } from "@/lib/api";

import type { ClientDetails } from "../types/client";

import type { ApiResponse } from "@/types/api-response";

export async function getClient(id: string) {
  const response = await api.get<
    ApiResponse<ClientDetails>
  >(`/clients/${id}`);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}