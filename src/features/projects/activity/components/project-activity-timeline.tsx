"use client";

import { Loader2 } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";

import { useProjectActivities } from "../hooks/use-project-activities";
import { ProjectActivityItem } from "./project-activity-item";

export function ProjectActivityTimeline() {
  const { data, isLoading, isError } = useProjectActivities();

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
        <AlertDescription>Failed to load project activities.</AlertDescription>
      </Alert>
    );
  }

  const activities = data?.activities ?? [];

  if (!activities.length) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
        No project activities found.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <ProjectActivityItem key={activity.id} activity={activity} />
      ))}
    </div>
  );
}
