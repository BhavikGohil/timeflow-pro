import { api } from "@/lib/api";

export async function getWeekEntries() {
  const { data } = await api.get("/time/week");

  return data.data;
}
