import { api } from "@/lib/api";

export async function bulkDeleteUsers(
  ids: string[],
) {
  const response =
    await api.post(
      "/users/bulk-delete",
      {
        ids,
      },
    );

  if (!response.data.success) {
    throw new Error(
      response.data.message,
    );
  }

  return response.data.data;
}