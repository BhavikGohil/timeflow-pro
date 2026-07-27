"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { RunningTimer } from "./running-timer";

interface Props {
  userId: string;
}

export function RunningTimerCard({ userId }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Timer</CardTitle>
      </CardHeader>

      <CardContent>
        <RunningTimer userId={userId} />
      </CardContent>
    </Card>
  );
}
