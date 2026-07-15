"use client";

import { Activity, Calendar, CalendarDays, CalendarRange } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";

import { useActivitySummary } from "../hooks/use-activity-summary";
import { ActivitySummaryCard } from "./activity-summary-card";

export function ActivitySummaryCards() {
  const { data, isLoading } = useActivitySummary();

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-[120px] rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <ActivitySummaryCard
        title="Total Activities"
        value={data?.totalActivities ?? 0}
        icon={<Activity className="h-5 w-5 text-muted-foreground" />}
      />

      <ActivitySummaryCard
        title="Today"
        value={data?.todayActivities ?? 0}
        icon={<CalendarDays className="h-5 w-5 text-muted-foreground" />}
      />

      <ActivitySummaryCard
        title="This Week"
        value={data?.weekActivities ?? 0}
        icon={<CalendarRange className="h-5 w-5 text-muted-foreground" />}
      />

      <ActivitySummaryCard
        title="This Month"
        value={data?.monthActivities ?? 0}
        icon={<Calendar className="h-5 w-5 text-muted-foreground" />}
      />
    </div>
  );
}
