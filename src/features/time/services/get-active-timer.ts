import { api } from "@/lib/api";

import type { TimeEntry } from "../types/time-entry";

export async function getActiveTimer(): Promise<TimeEntry | null> {
  const { data } = await api.get<{
    data: TimeEntry | null;
  }>("/time/active");

  return data.data;
}
