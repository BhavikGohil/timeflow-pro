import { api } from "@/lib/api";

import { ApiResponse } from "@/types/api-response";

import { User } from "../types/user.type";

export async function uploadAvatar(
  id: string,
  file: File,
) {
  const formData = new FormData();

  formData.append("file", file);

  const response =
    await api.patch<
      ApiResponse<User>
    >(
      `/users/${id}/avatar`,
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      },
    );

  if (!response.data.success) {
    throw new Error(
      response.data.message,
    );
  }

  return response.data.data;
}