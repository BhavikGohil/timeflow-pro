"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useWeekEntries } from "../hooks/use-week-entries";

export function WeekEntriesCard() {
  const { data, isLoading } = useWeekEntries();

  if (isLoading) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>This Week</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="text-3xl font-bold">{data?.length ?? 0}</div>

        <p className="text-sm text-muted-foreground">Entries this week</p>
      </CardContent>
    </Card>
  );
}
