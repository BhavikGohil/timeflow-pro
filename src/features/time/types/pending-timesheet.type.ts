export interface PendingTimesheet {
  id: string;

  durationSeconds: number;

  approvalStatus: "PENDING" | "APPROVED" | "REJECTED";

  user: {
    id: string;
    firstName: string;
    lastName: string;
    employeeCode: string;
  };

  project: {
    id: string;
    name: string;
  };

  task: {
    id: string;
    name: string;
  } | null;
}
