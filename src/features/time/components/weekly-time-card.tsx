"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { formatDuration } from "../lib/duration";
import { useWeekEntries } from "../hooks/use-week-entries";
import { TimeEntry } from "../types/time-entry";

export function WeeklyTimeCard() {
  const { data, isLoading } = useWeekEntries();

  if (isLoading) {
    return null;
  }

  const total =
    data?.reduce(
      (sum: number, item: TimeEntry) => sum + item.durationSeconds,
      0,
    ) ?? 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>This Week</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="text-3xl font-bold">{formatDuration(total)}</div>
      </CardContent>
    </Card>
  );
}
