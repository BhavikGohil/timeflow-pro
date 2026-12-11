import { api } from "@/lib/api";

interface Props {
  id: string;
  startTime?: string;
  endTime?: string;
  description?: string;
  billable?: boolean;
}

export async function updateTimeEntry({ id, ...payload }: Props) {
  const { data } = await api.patch(`/time/entries/${id}`, payload);

  return data.data;
}
