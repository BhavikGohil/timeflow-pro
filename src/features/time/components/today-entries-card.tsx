"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useTodayEntries } from "../hooks/use-today-entries";

export function TodayEntriesCard() {
  const { data, isLoading } = useTodayEntries();

  if (isLoading) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Todays Entries</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="text-3xl font-bold">{data?.length ?? 0}</div>

        <p className="text-sm text-muted-foreground">
          Time entries logged today
        </p>
      </CardContent>
    </Card>
  );
}
