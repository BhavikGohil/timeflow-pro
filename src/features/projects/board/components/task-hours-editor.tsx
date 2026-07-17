"use client";

import { Input } from "@/components/ui/input";

import type { TaskHoursEditorProps } from "../types/task-sheet-types";

export function TaskHoursEditor({
  estimatedHours,
  actualHours,
  disabled = false,
  onEstimatedHoursChange,
  onActualHoursChange,
}: TaskHoursEditorProps) {
  function parseNumber(value: string): number | null {
    if (value.trim() === "") {
      return null;
    }

    const parsed = Number(value);

    if (Number.isNaN(parsed)) {
      return null;
    }

    return Math.max(0, parsed);
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">Time Tracking</h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm text-muted-foreground">
            Estimated Hours
          </label>

          <Input
            type="number"
            min={0}
            disabled={disabled}
            value={estimatedHours ?? ""}
            placeholder="0"
            onChange={(e) =>
              onEstimatedHoursChange(parseNumber(e.target.value))
            }
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-muted-foreground">Actual Hours</label>

          <Input
            type="number"
            min={0}
            disabled={disabled}
            value={actualHours ?? ""}
            placeholder="0"
            onChange={(e) => onActualHoursChange(parseNumber(e.target.value))}
          />
        </div>
      </div>
    </div>
  );
}
