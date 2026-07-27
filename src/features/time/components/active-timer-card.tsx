"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { ActiveTimer } from "./active-timer";

export function ActiveTimerCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Timer</CardTitle>
      </CardHeader>

      <CardContent>
        <ActiveTimer />
      </CardContent>
    </Card>
  );
}
