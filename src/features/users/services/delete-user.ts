import { api } from "@/lib/api";

export async function deleteUser(id: string) {
  const response = await api.delete(`/users/${id}`);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}