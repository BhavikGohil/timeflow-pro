import { api } from "@/lib/api";

export async function getTimeEntry(id: string) {
  const { data } = await api.get(`/time/${id}`);

  return data.data;
}
