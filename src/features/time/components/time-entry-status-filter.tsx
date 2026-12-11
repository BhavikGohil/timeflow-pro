"use client";

import { TimeEntryStatus } from "@prisma/client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  value?: TimeEntryStatus;
  onChange: (value: TimeEntryStatus | undefined) => void;
}

export function TimeEntryStatusFilter({ value, onChange }: Props) {
  return (
    <Select
      value={value ?? "ALL"}
      onValueChange={(value) =>
        onChange(value === "ALL" ? undefined : (value as TimeEntryStatus))
      }
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Status" />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="ALL">All Statuses</SelectItem>

        {Object.values(TimeEntryStatus).map((status) => (
          <SelectItem key={status} value={status}>
            {status}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
