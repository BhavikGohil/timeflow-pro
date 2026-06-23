import { api } from "@/lib/api";
import { ApiResponse } from "@/types/api-response";

export async function deleteUser(
  id: string,
) {
  const response =
    await api.delete<
      ApiResponse<null>
    >(`/users/${id}`);

  if (!response.data.success) {
    throw new Error(
      response.data.message,
    );
  }

  return true;
}