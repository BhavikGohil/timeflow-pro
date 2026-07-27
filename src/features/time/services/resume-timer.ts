import { api } from "@/lib/api";

export interface ResumeTimerInput {
  id: string;
  userId: string;
}

export async function resumeTimer({ id, userId }: ResumeTimerInput) {
  const { data } = await api.patch(`/time/${id}/resume`, {
    userId,
  });

  return data.data;
}
