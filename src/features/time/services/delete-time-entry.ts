import { api } from "@/lib/api";

export async function deleteTimeEntry(id: string) {
  const { data } = await api.delete(`/time/entries/${id}`);

  return data.data;
}
