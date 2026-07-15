"use client";

import { Progress } from "@/components/ui/progress";

interface TaskProgressProps {
  progress: number;
}

export function TaskProgress({ progress }: TaskProgressProps) {
  return (
    <div className="space-y-1">
      <Progress value={progress} />

      <p className="text-right text-xs text-muted-foreground">{progress}%</p>
    </div>
  );
}
