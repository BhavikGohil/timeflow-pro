"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { formatDuration } from "../lib/duration";

interface Props {
  title: string;
  seconds: number;
}

export function TimeSummaryCard({ title, seconds }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">{title}</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="text-3xl font-bold tabular-nums">
          {formatDuration(seconds)}
        </div>
      </CardContent>
    </Card>
  );
}
