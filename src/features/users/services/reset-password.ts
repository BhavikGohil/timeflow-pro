import { api } from "@/lib/api";

import { ApiResponse } from "@/types/api-response";

interface ResetPasswordPayload {
  password: string;
  forcePasswordChange: boolean;
}

interface ResetPasswordResponse {
  id: string;
  email: string;
}

export async function resetPassword(
  id: string,
  data: ResetPasswordPayload,
) {
  const response =
    await api.patch<
      ApiResponse<ResetPasswordResponse>
    >(
      `/users/${id}/reset-password`,
      data,
    );

  if (!response.data.success) {
    throw new Error(
      response.data.message,
    );
  }

  return response.data.data;
}