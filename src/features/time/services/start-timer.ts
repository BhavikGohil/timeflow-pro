import { api } from "@/lib/api";

export interface StartTimerInput {
  projectId: string;
  taskId?: string;
  userId: string;
  description?: string;
  billable?: boolean;
}

export async function startTimer(input: StartTimerInput) {
  const { data } = await api.post("/time/start", input);

  return data.data;
}
