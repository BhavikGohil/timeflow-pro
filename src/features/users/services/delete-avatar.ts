import { api } from "@/lib/api";

import { ApiResponse } from "@/types/api-response";

import { User } from "../types/user.type";

export async function deleteAvatar(
  id: string,
) {
  const response =
    await api.delete<
      ApiResponse<User>
    >(`/users/${id}/avatar`);

  if (!response.data.success) {
    throw new Error(
      response.data.message,
    );
  }

  return response.data.data;
}