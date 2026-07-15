"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ProjectSummaryCardProps {
  projectName: string;
  totalTasks: number;
  completedTasks: number;
}

export function ProjectSummaryCard({
  projectName,
  totalTasks,
  completedTasks,
}: ProjectSummaryCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{projectName}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-2">
        <div className="flex justify-between">
          <span>Total Tasks</span>
          <span>{totalTasks}</span>
        </div>

        <div className="flex justify-between">
          <span>Completed</span>
          <span>{completedTasks}</span>
        </div>
      </CardContent>
    </Card>
  );
}
