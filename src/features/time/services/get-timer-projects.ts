import { api } from "@/lib/api";

export interface TimerProject {
  id: string;
  name: string;
}

export async function getTimerProjects(): Promise<TimerProject[]> {
  const { data } = await api.get("/time/projects");

  return data.data;
}
