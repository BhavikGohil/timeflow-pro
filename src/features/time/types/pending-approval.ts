export interface PendingApproval {
  id: string;
  userName: string;
  taskName: string;
  date: string;
  duration: string;
  billable: boolean;
  approved: boolean;
  status: string;
}
