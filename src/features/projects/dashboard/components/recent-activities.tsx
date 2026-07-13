"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Activity } from "lucide-react";
import { useRecentActivities } from "../hooks/use-recent-activities";
import { RecentActivityItem } from "./recent-activity-item";
import { DashboardCardHeader } from "./dashboard-card-header";
import { DashboardCardSkeleton } from "./dashboard-card-skeleton";

export function RecentActivities() {
  const { data, isLoading } = useRecentActivities();

  if (isLoading) {
    return <DashboardCardSkeleton rows={5} />;
  }

  return (
    <Card>
      <DashboardCardHeader
        title="Recent Activity"
        description="Latest 5 activities"
        icon={Activity}
        href="/projects"
      />

      <CardContent className="space-y-4">
        {data?.length ? (
          data.map((activity) => (
            <RecentActivityItem key={activity.id} activity={activity} />
          ))
        ) : (
          <p className="text-center text-sm text-muted-foreground">
            No recent activity found.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
