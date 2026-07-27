import { TimeEntryStatus } from "@prisma/client";

export interface TimeEntry {
  id: string;

  startTime: Date;
  endTime: Date | null;

  durationSeconds: number;

  status: TimeEntryStatus;

  billable: boolean;

  projectId: string;
  projectName: string;

  taskId: string | null;
  taskName: string | null;
}
