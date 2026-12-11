import { api } from "@/lib/api";

export interface CreateTimeEntryInput {
  projectId: string;

  taskId?: string;

  description?: string;

  startTime: Date;

  endTime: Date;

  billable?: boolean;
}

export async function createTimeEntry(input: CreateTimeEntryInput) {
  const { data } = await api.post("/time/entries", input);

  return data.data;
}
