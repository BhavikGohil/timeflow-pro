import { api } from "@/lib/api";

export async function getPendingTimesheets() {
  const { data } = await api.get("/time/pending");

  return data.data;
}
