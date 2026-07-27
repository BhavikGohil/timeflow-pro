import { api } from "@/lib/api";

interface Props {
  id: string;
  approvedById: string;
}

export async function approveTimesheet({ id, approvedById }: Props) {
  const { data } = await api.patch(`/time/${id}/approve`, {
    approvedById,
  });

  return data.data;
}
