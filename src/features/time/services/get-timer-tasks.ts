import { api } from "@/lib/api";

export interface TimerTask {
  id: string;
  name: string;
}

export async function getTimerTasks(projectId: string) {
  if (!projectId) {
    return [];
  }

  const { data } = await api.get<{
    data: TimerTask[];
  }>("/time/tasks", {
    params: {
      projectId,
    },
  });

  return data.data;
}
