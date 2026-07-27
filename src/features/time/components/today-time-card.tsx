"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { formatDuration } from "../lib/duration";
import { useTodayEntries } from "../hooks/use-today-entries";
import { TimeEntry } from "../types/time-entry";

export function TodayTimeCard() {
  const { data, isLoading } = useTodayEntries();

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
        <CardTitle>Today</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="text-3xl font-bold">{formatDuration(total)}</div>
      </CardContent>
    </Card>
  );
}
