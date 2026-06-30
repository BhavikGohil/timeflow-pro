import { api } from "@/lib/api";

import { ApiResponse } from "@/types/api-response";

import { UserLoginHistory } from "../types/user-login-history";

export async function getLoginHistory(
  userId: string,
) {
  const response =
    await api.get<
      ApiResponse<UserLoginHistory[]>
    >(
      `/users/${userId}/login-history`,
    );

  if (!response.data.success) {
    throw new Error(
      response.data.message,
    );
  }

  return response.data.data;
}