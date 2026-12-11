export interface UpdateTimeEntryInput {
  id: string;

  description?: string;

  billable?: boolean;

  hourlyRate?: number | null;
}
