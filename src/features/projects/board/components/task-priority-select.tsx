"use client";

import { TaskPriority } from "@prisma/client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { TaskPrioritySelectProps } from "../types/task-sheet-types";

const PRIORITIES: TaskPriority[] = [
  TaskPriority.LOW,
  TaskPriority.MEDIUM,
  TaskPriority.HIGH,
  TaskPriority.CRITICAL,
];

export function TaskPrioritySelect({
  value,
  onChange,
  disabled,
}: TaskPrioritySelectProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        Priority
      </label>

      <Select
        value={value}
        disabled={disabled}
        onValueChange={(value) =>
          onChange(value as TaskPriority)
        }
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select priority" />
        </SelectTrigger>

        <SelectContent>
          {PRIORITIES.map((priority) => (
            <SelectItem
              key={priority}
              value={priority}
            >
              {priority.charAt(0) +
                priority.slice(1).toLowerCase()}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}