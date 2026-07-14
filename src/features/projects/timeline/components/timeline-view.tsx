"use client";

import { Loader2 } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";

import { useProjectTimeline } from "../hooks/use-project-timeline";
import { TimelineEventItem } from "./timeline-event-item";
import { TimelineHeader } from "./timeline-header";
import { TimelineLegend } from "./timeline-legend";

export function TimelineView() {
  const { data, isLoading, isError } = useProjectTimeline();

  if (isLoading) {
    return (
      <div className="flex h-80 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert variant="destructive">
        <AlertDescription>Failed to load project timeline.</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      <TimelineHeader totalEvents={data?.summary.totalEvents ?? 0} />

      <TimelineLegend />

      <div className="space-y-4">
        {data?.events.length ? (
          data.events.map((event) => (
            <TimelineEventItem key={event.id} event={event} />
          ))
        ) : (
          <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
            No timeline events found.
          </div>
        )}
      </div>
    </div>
  );
}
