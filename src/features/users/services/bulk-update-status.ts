import { api } from "@/lib/api";

export async function bulkUpdateStatus(
  ids: string[],
  status:
    | "ACTIVE"
    | "INACTIVE",
) {
  const response =
    await api.post(
      "/users/bulk-status",
      {
        ids,
        status,
      },
    );

  return response.data;
}