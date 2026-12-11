"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { ActiveTimer } from "../components/active-timer";
import { TimerControls } from "./timer-controls";

export function ActiveTimerCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Timer</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <ActiveTimer />

        <TimerControls />
      </CardContent>
    </Card>
  );
}
