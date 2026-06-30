import { UpdateProfileValues } from "@/features/users/schemas/update-profile.schema";
import { api } from "@/lib/api";
import { ApiResponse } from "@/types/api-response";
import { User } from "@/types/user.type";

export async function updateProfile(id: string, data: UpdateProfileValues) {
  const response = await api.patch<ApiResponse<User>>(
    `/users/${id}/profile`,
    data,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
