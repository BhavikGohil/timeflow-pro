"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { ActivityTimeline } from "./activity-timeline";

interface Props {
  taskId: string;
}

export function ActivityCard({ taskId }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity</CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        <ActivityTimeline taskId={taskId} />
      </CardContent>
    </Card>
  );
}
