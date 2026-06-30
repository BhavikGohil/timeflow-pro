import { api } from "@/lib/api";

import { ApiResponse } from "@/types/api-response";

import { User } from "../types/user.type";

export type UserStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED";

interface ChangeStatusPayload {
  status: UserStatus;
}

export async function changeUserStatus(id: string, data: ChangeStatusPayload) {
  const response = await api.patch<ApiResponse<User>>(
    `/users/${id}/status`,
    data,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
