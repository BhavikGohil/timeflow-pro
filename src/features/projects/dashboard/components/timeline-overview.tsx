"use client";

import { Card, CardContent } from "@/components/ui/card";

import { GitBranch } from "lucide-react";

import { useTimelineOverview } from "../hooks/use-timeline-overview";

import { TimelineItem } from "./timeline-item";
import { TimelineOverviewSkeleton } from "./timeline-overview-skeleton";
import { DashboardCardHeader } from "./dashboard-card-header";
import { DashboardCardFooter } from "./dashboard-card-footer";

export function TimelineOverview() {
  const { data, isLoading } = useTimelineOverview();

  if (isLoading) {
    return <TimelineOverviewSkeleton />;
  }

  return (
    <Card>
      <DashboardCardHeader
        title="Timeline Overview"
        description="Latest project timelines"
        icon={GitBranch}
        href="/projects"
      />

      <CardContent className="space-y-4">
        {data?.length ? (
          data.map((timeline) => (
            <TimelineItem key={timeline.id} timeline={timeline} />
          ))
        ) : (
          <p className="text-center text-sm text-muted-foreground">
            No timeline available.
          </p>
        )}
        <DashboardCardFooter href="/projects" />
      </CardContent>
    </Card>
  );
}
