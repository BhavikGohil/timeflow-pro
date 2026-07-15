"use client";

import { TaskStatus } from "@prisma/client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  value: TaskStatus[];
  onChange(value: TaskStatus[]): void;
}

export function StatusFilter({ value, onChange }: Props) {
  return (
    <Select
      value={value[0] ?? ""}
      onValueChange={(status) => onChange(status ? [status as TaskStatus] : [])}
    >
      <SelectTrigger className="w-44">
        <SelectValue placeholder="Status" />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="">All Statuses</SelectItem>

        {Object.values(TaskStatus).map((status) => (
          <SelectItem key={status} value={status}>
            {status.replaceAll("_", " ")}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
