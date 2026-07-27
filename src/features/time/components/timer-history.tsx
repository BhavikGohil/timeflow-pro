"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { RecentTimeEntries } from "./recent-time-entries";

export function TimerHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Timer History</CardTitle>
      </CardHeader>

      <CardContent>
        <RecentTimeEntries />
      </CardContent>
    </Card>
  );
}
