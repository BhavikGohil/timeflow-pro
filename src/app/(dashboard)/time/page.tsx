import { TimeSummaryCards } from "@/features/time/components/time-summary-cards";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import PendingApprovalsCard from "@/features/time/components/pending-approvals-card";
// import { TimerCard } from "@/features/time/components/timer-card";
import { RecentEntries } from "@/features/time/components/recent-entries";
import { ActiveTimerCard } from "@/features/time/components/active-timer-card";
import { WeeklyHoursChart } from "@/features/time/components/weekly-hours-chart";
import { QuickActions } from "@/features/time/components/quick-actions";

export default async function TimePage() {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return null;
  }

  return (
    // <div className="space-y-6">
    //   <TimeSummaryCards userId={currentUser.id} />

    //   <TimerCard />

    //   <div className="grid gap-6 md:grid-cols-2">
    //     <PendingApprovalsCard />

    //     <RecentEntries />
    //   </div>
    // </div>
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Time Tracking</h1>

          <p className="text-muted-foreground">
            Track work hours, manage timers and review your timesheets.
          </p>
        </div>

        <QuickActions />
      </div>

      <TimeSummaryCards userId={currentUser.id} />

      <ActiveTimerCard />

      <div className="grid gap-6 xl:grid-cols-2">
        <PendingApprovalsCard />
        <RecentEntries />
      </div>

      <WeeklyHoursChart />
    </div>
  );
}
