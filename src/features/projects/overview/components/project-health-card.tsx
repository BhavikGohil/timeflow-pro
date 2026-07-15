"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ProjectHealthCardProps {
  health: {
    score: number;
    label: string;
  };
}

export function ProjectHealthCard({ health }: ProjectHealthCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Health</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="text-4xl font-bold">{health.score}%</div>

        <p className="mt-2 text-muted-foreground">{health.label}</p>
      </CardContent>
    </Card>
  );
}
