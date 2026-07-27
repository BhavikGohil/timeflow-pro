import { api } from "@/lib/api";

export async function getTodayEntries() {
  const { data } = await api.get("/time/today");

  return data.data;
}
