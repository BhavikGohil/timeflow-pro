import ApprovalSummaryCards from "@/features/time/components/approval-summary-cards";
import TimesheetApprovalTable from "@/features/time/components/timesheet-approval-table";

import { getPendingTimesheets } from "@/server/services/time/get-pending-timesheets";

export default async function TimeApprovalPage() {
  const entries = await getPendingTimesheets();

  return (
    <div className="space-y-6">
      <ApprovalSummaryCards
        pending={entries.length}
        approved={0}
        rejected={0}
      />

      <TimesheetApprovalTable entries={entries} />
    </div>
  );
}
