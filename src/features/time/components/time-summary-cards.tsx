"use client";

import { TodayTimeCard } from "./today-time-card";
import { WeeklyTimeCard } from "./weekly-time-card";
import { BillableSummary } from "./billable-summary";
// import { ActiveTimerCard } from "./active-timer-card";

interface Props {
  userId: string;
}

export function TimeSummaryCards({ userId }: Props) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <TodayTimeCard />

      <WeeklyTimeCard />

      <BillableSummary userId={userId} />

      {/* <ActiveTimerCard /> */}
    </div>
  );
}
