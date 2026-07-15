"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Progress } from "@/components/ui/progress";

interface ProjectProgressCardProps {
  progress: {
    completed: number;
    total: number;
    percentage: number;
  };
}

export function ProjectProgressCard({ progress }: ProjectProgressCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Progress</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <Progress value={progress.percentage} />

        <div className="flex items-center justify-between text-sm">
          <span>
            {progress.completed} / {progress.total} Tasks
          </span>

          <span>{progress.percentage}%</span>
        </div>
      </CardContent>
    </Card>
  );
}
