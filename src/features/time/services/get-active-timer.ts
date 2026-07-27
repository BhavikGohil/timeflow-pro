import { api } from "@/lib/api";

export async function getActiveTimer() {
  const { data } = await api.get("/time/active");

  return data.data;
}
