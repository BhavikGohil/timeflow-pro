import { TimesheetPageHeader } from "@/features/time/components/timesheet-page-header";
import { TimesheetSummary } from "@/features/time/components/timesheet-summary";
// import { TimeEntryFilterBar } from "@/features/time/components/time-entry-filter-bar";
import { TimesheetTable } from "@/features/time/components/timesheet-table";

export default function TimesheetPage() {
  return (
    <div className="space-y-6">
      <TimesheetPageHeader />

      <TimesheetSummary />

      {/* <TimeEntryFilterBar /> */}

      <TimesheetTable />
    </div>
  );
}
