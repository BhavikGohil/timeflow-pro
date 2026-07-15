"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectStatItem } from "./project-stat-item";

interface QuickStatsCardProps {
  openTasks: number;
  completedTasks: number;
  members: number;
}

export function QuickStatsCard({
  openTasks,
  completedTasks,
  members,
}: QuickStatsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Stats</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <ProjectStatItem label="Open Tasks" value={openTasks} />

        <ProjectStatItem label="Completed" value={completedTasks} />

        <ProjectStatItem label="Members" value={members} />
      </CardContent>
    </Card>
  );
}
