import { ApiResponse } from "@/types/api-response";
import { User } from "../types/user.type";
import { api } from "@/lib/api";

export async function getUser(
  id: string,
) {
  const response =
    await api.get<
      ApiResponse<User>
    >(`/users/${id}`);

  if (!response.data.success) {
    throw new Error(
      response.data.message,
    );
  }

  return response.data.data;
}