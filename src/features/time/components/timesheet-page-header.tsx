"use client";

import { CalendarDays } from "lucide-react";

import { Button } from "@/components/ui/button";

import { ExportTimesheetButton } from "./export-timesheet-button";

interface Props {
  onToday?: () => void;
}

export function TimesheetPageHeader({ onToday }: Props) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Timesheet</h1>

        <p className="text-muted-foreground">
          Review, edit and export your time entries.
        </p>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" onClick={onToday}>
          <CalendarDays className="mr-2 h-4 w-4" />
          Today
        </Button>

        <ExportTimesheetButton />
      </div>
    </div>
  );
}
