import { api } from "@/lib/api";

export interface PauseTimerInput {
  id: string;
  userId: string;
}

export async function pauseTimer({ id, userId }: PauseTimerInput) {
  const { data } = await api.patch(`/time/${id}/pause`, {
    userId,
  });

  return data.data;
}
