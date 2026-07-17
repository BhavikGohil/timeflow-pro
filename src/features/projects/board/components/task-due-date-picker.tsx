"use client";

import { CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import type { TaskDueDatePickerProps } from "../types/task-sheet-types";

export function TaskDueDatePicker({
  value,
  onChange,
  disabled,
}: TaskDueDatePickerProps) {
  const selectedDate = value ? new Date(value) : undefined;

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Due Date</label>

      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            className="w-full justify-start text-left font-normal"
          >
            <CalendarIcon className="mr-2 h-4 w-4" />

            {selectedDate
              ? selectedDate.toLocaleDateString()
              : "Select due date"}
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => onChange(date ? date.toISOString() : null)}
          />

          <div className="border-t p-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="w-full"
              onClick={() => onChange(null)}
            >
              Clear
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
