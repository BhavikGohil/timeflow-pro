"use client";

import { Pause, Play, Square } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useActiveTimer } from "../hooks/use-active-timer";

export function TimerControls() {
  const { data: timer } = useActiveTimer();

  if (!timer) {
    return (
      <Button className="w-full">
        <Play className="mr-2 h-4 w-4" />
        Start Timer
      </Button>
    );
  }

  return (
    <div className="flex gap-3">
      <Button variant="secondary" className="flex-1">
        <Pause className="mr-2 h-4 w-4" />
        Pause
      </Button>

      <Button variant="destructive" className="flex-1">
        <Square className="mr-2 h-4 w-4" />
        Stop
      </Button>
    </div>
  );
}
