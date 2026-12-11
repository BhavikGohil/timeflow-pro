"use client";

import { Plus, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// import { DateRangePicker } from "./date-range-picker";
// import { TimeEntryFilterBar } from "./time-entry-filter-bar";
// import { CreateTimeEntryDialog } from "./create-time-entry-dialog";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
}

export function TimesheetToolbar({ search, onSearchChange }: Props) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-wrap items-center gap-3">
        <Input
          placeholder="Search project, task or description..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full lg:w-80"
        />

        {/* <DateRangePicker />

        <TimeEntryFilterBar /> */}
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
{/* 
        <CreateTimeEntryDialog>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Manual Entry
          </Button>
        </CreateTimeEntryDialog> */}
      </div>
    </div>
  );
}
