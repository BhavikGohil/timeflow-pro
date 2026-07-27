export interface MonthlyTimesheet {
  id: string;
  date: string;
  projectName: string;
  taskName: string;
  durationSeconds: number;
  billable: boolean;
  status: string;
}
