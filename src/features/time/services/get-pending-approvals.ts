import { api } from "@/lib/api";

export async function getPendingApprovals() {
  const { data } = await api.get("/time/pending-approvals");

  return data.data;
}