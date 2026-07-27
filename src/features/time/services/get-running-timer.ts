import { api } from "@/lib/api";

export async function getRunningTimer() {
  const { data } = await api.get("/time/running");

  return data.data;
}