import { api } from "@/lib/api";

export interface StopTimerInput {
  id: string;
  userId: string;
}

export async function stopTimer({ id, userId }: StopTimerInput) {
  const { data } = await api.patch(`/time/${id}/stop`, {
    userId,
  });

  return data.data;
}
