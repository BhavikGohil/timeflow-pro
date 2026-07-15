"use client";

import { TaskPriority } from "@prisma/client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  value: TaskPriority[];
  onChange(value: TaskPriority[]): void;
}

export function PriorityFilter({ value, onChange }: Props) {
  return (
    <Select
      value={value[0] ?? ""}
      onValueChange={(priority) => onChange([priority as TaskPriority])}
    >
      <SelectTrigger className="w-44">
        <SelectValue placeholder="Priority" />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="LOW">Low</SelectItem>

        <SelectItem value="MEDIUM">Medium</SelectItem>

        <SelectItem value="HIGH">High</SelectItem>

        <SelectItem value="CRITICAL">Critical</SelectItem>
      </SelectContent>
    </Select>
  );
}
