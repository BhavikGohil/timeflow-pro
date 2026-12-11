"use client";

import { Clock } from "lucide-react";

import { Button } from "@/components/ui/button";

export function TimeEntriesHeader() {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Time Entries</h1>

        <p className="text-muted-foreground">
          Review, edit and submit your timesheets.
        </p>
      </div>

      <Button>
        <Clock className="mr-2 h-4 w-4" />
        Start Timer
      </Button>
    </div>
  );
}
