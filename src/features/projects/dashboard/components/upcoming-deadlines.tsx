"use client";

import { Card, CardContent } from "@/components/ui/card";
import { CalendarClock } from "lucide-react";
import { useUpcomingDeadlines } from "../hooks/use-upcoming-deadlines";
import { UpcomingDeadlineCard } from "./upcoming-deadline-card";
import { UpcomingDeadlinesSkeleton } from "./upcoming-deadlines-skeleton";
import { DashboardCardHeader } from "./dashboard-card-header";

export function UpcomingDeadlines() {
  const { data, isLoading } = useUpcomingDeadlines();

  if (isLoading) {
    return <UpcomingDeadlinesSkeleton />;
  }

  return (
    <Card>
      <DashboardCardHeader
        title="Upcoming Deadlines"
        description="Top 5 upcoming tasks"
        icon={CalendarClock}
        href="/tasks"
      />

      <CardContent className="space-y-4">
        {data?.length ? (
          data.map((deadline) => (
            <UpcomingDeadlineCard key={deadline.id} deadline={deadline} />
          ))
        ) : (
          <p className="text-center text-sm text-muted-foreground">
            No upcoming deadlines.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
