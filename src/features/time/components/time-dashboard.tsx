"use client";

import { ActiveTimerCard } from "./active-timer-card";
import { TodayEntriesCard } from "./today-entries-card";
import { WeekEntriesCard } from "./week-entries-card";
import { BillableSummary } from "./billable-summary";

interface Props {
  userId: string;
}

export function TimeDashboard({ userId }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <ActiveTimerCard />

      <TodayEntriesCard />

      <WeekEntriesCard />

      <BillableSummary userId={userId} />
    </div>
  );
}
