
import { ApiResponse } from "@/types/api-response";
import { User } from "../types/user.type";
import { UserFormValues } from "../schemas/user.schema";
import { api } from "@/lib/api";

export async function createUser(
  data: UserFormValues,
) {
  const response =
    await api.post<
      ApiResponse<User>
    >("/users", data);

  if (!response.data.success) {
    throw new Error(
      response.data.message,
    );
  }

  return response.data.data;
}