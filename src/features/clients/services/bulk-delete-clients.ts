import { api } from "@/lib/api";

import type {
  BulkDeleteClientRequest,
  BulkDeleteClientResponse,
} from "../types/client";

import type { ApiResponse } from "@/types/api-response";

export async function bulkDeleteClients(
  data: BulkDeleteClientRequest,
) {
  const response = await api.post<
    ApiResponse<BulkDeleteClientResponse>
  >("/clients/bulk-delete", data);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}