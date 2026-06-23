import { api } from "@/lib/api";

export async function getDepartments() {
  const response =
    await api.get("/departments");

  return response.data.data;
}