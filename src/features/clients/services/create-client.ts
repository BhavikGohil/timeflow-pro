import { api } from "@/lib/api";

import type {
  ClientDetails,
  CreateClientRequest,
} from "../types/client";

import type { ApiResponse } from "@/types/api-response";

export async function createClient(
  data: CreateClientRequest,
) {
  const response = await api.post<
    ApiResponse<ClientDetails>
  >("/clients", data);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}