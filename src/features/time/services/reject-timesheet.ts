import { api } from "@/lib/api";

interface Props {
  id: string;
  reason?: string;
}

export async function rejectTimesheet({ id, reason }: Props) {
  const { data } = await api.patch(`/time/${id}/reject`, {
    reason,
  });

  return data.data;
}
