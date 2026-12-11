"use client";

import { Play, Square } from "lucide-react";

import { Button } from "@/components/ui/button";

interface Props {
  running: boolean;
  loading: boolean;
  disabled?: boolean;
  onStart: () => void;
  onStop: () => void;
}

export function TimerActions({
  running,
  loading,
  disabled,
  onStart,
  onStop,
}: Props) {
  if (running) {
    return (
      <Button
        className="w-full"
        variant="destructive"
        onClick={onStop}
        disabled={loading}
      >
        <Square className="mr-2 h-4 w-4" />
        Stop Timer
      </Button>
    );
  }

  return (
    <Button className="w-full" onClick={onStart} disabled={loading || disabled}>
      <Play className="mr-2 h-4 w-4" />
      Start Timer
    </Button>
  );
}
