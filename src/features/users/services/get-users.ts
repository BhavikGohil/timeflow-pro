import { api } from "@/lib/api";
import type { UserFilters } from "../types/user-filter.type";

export async function getUsers(
  params?: UserFilters,
) {
  const response = await api.get(
    "/users",
    {
      params,
    },
  );

  if (!response.data.success) {
    throw new Error(
      response.data.message,
    );
  }

  return response.data.data;
}